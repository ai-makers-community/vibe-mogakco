"""Refresh the public mentor signup table using comments on issue 6."""
import json
import os
import re
from collections import defaultdict
from datetime import date
from pathlib import Path
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
ISSUE_URL = "https://api.github.com/repos/ai-makers-community/vibe-mogakco/issues/6"
START = "<!-- mentor-roster:start -->"
END = "<!-- mentor-roster:end -->"
LOGIN = re.compile(r"[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})")
DATE_LIST = re.compile(r"(?:당번\s*신청\s*[:：]\s*)?(\d{4}-\d{2}-\d{2}(?:[\s,，]+\d{4}-\d{2}-\d{2})*)")


def read_slots(schedule_text):
    """Use the cohort schedule as the source of session dates."""
    section = schedule_text.split("## 세션 일정 (초안)")[1].split("###")[0]
    first_date = re.search(r"첫 세션은 (\d{4})년 (\d{1,2})월 (\d{1,2})일", section)
    first = date(*map(int, first_date.groups()))
    slots = {}
    for line in section.splitlines():
        cells = [cell.strip() for cell in line.strip().strip("|").split("|")]
        if len(cells) != 5 or not cells[0].isdigit():
            continue
        for cell in cells[1:4]:
            if cell == "세션 없음":
                continue
            month, day = map(int, cell.split("-"))
            session = date(first.year + (month < first.month), month, day)
            slots[session.isoformat()] = "개최 확인 중" if "설 연휴" in cells[4] else ""
    if not slots or min(slots) != first.isoformat():
        raise ValueError("Cohort schedule does not match the first session")
    return dict(sorted(slots.items()))


def registered_mentors(comments, slots):
    """Use comment authors only; never copy arbitrary comment text to the table."""
    registered = defaultdict(set)
    for comment in comments:
        user = comment.get("user") or {}
        login = user.get("login", "")
        match = DATE_LIST.fullmatch((comment.get("body") or "").strip())
        if user.get("type") != "User" or not LOGIN.fullmatch(login) or not match:
            continue
        for day in re.split(r"[\s,，]+", match.group(1)):
            if day in slots:
                registered[day].add(login)
    return registered


def render_roster(slots, registered):
    lines = [START, "### 공개 당번표 · 자동 등록", "",
             "댓글에 작성한 날짜를 기준으로 자동 집계합니다. 개최 여부는 운영진 안내를 따릅니다.", "",
             "| 날짜 (20:00-22:00 KST) | 등록 멘토 | 인원 | 일정 |",
             "|---|---|---:|---|"]
    weekdays = "월화수목금토일"
    for day, note in slots.items():
        names = sorted(registered.get(day, ()), key=str.lower)
        label = f"{day}({weekdays[date.fromisoformat(day).weekday()]})"
        links = ", ".join(f"[{name}](https://github.com/{name})" for name in names)
        lines.append(f"| {label} | {links or '미등록'} | {len(names)} | {note or '예정'} |")
    return "\n".join(lines + [END])


def replace_roster(body, roster):
    if body.count(START) != 1 or body.count(END) != 1:
        raise ValueError("Expected exactly one roster marker pair")
    begin, end = body.index(START), body.index(END) + len(END)
    if end <= begin:
        raise ValueError("Invalid roster marker order")
    return body[:begin] + roster + body[end:]


def request(url, token, data=None):
    headers = {
        "Accept": "application/vnd.github+json",
        "Authorization": f"Bearer {token}",
        "X-GitHub-Api-Version": "2026-03-10",
    }
    payload = json.dumps(data).encode("utf-8") if data is not None else None
    if payload is not None:
        headers["Content-Type"] = "application/json"
    req = Request(url, data=payload, headers=headers, method="PATCH" if payload else "GET")
    with urlopen(req, timeout=30) as response:
        return json.load(response)


def main():
    token = os.environ["GH_TOKEN"]
    slots = read_slots((ROOT / "cohorts/2026-winter/README.md").read_text())
    comments = []
    page = 1
    while True:
        batch = request(f"{ISSUE_URL}/comments?per_page=100&page={page}", token)
        comments.extend(batch)
        if len(batch) < 100:
            break
        page += 1
    issue = request(ISSUE_URL, token)
    body = issue["body"]
    updated = replace_roster(body, render_roster(slots, registered_mentors(comments, slots)))
    if updated != body:
        request(ISSUE_URL, token, {"body": updated})
    print("Mentor roster refreshed.")


if __name__ == "__main__":
    main()
