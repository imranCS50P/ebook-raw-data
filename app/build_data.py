#!/usr/bin/env python3
"""
Transforms ../ebook_data.json into app/curriculum-data.js
with flattened 35-chapter sequential progression, 106 inline quick checks,
and 35 bilingual end-of-chapter assessments (5 MCQs each = 175 questions).
"""

import json
import os
import random
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "ebook_data.json")
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "curriculum-data.js")

with open(SRC, "r", encoding="utf-8") as f:
    raw = json.load(f)

rng = random.Random(20261227)

# Collect global pools for plausible distractors
all_terms = []
all_tools = []
all_sections_meta = []

for d in raw["domains"]:
    for lp in d["learning_paths"]:
        for m in lp["modules"]:
            for ch in m["chapters"]:
                for sec in ch["sections"]:
                    all_sections_meta.append({
                        "domain_id": d["id"],
                        "chapter_id": ch["id"],
                        "section_id": sec["id"],
                        "title_en": sec["title_en"],
                        "title_ur": sec["title_ur_hi"],
                        "tools": sec.get("tools_and_technologies", []),
                        "subtopics": sec.get("subtopics", []),
                    })
                    for kt in sec.get("key_terminology", []):
                        all_terms.append({
                            "domain_id": d["id"],
                            "chapter_id": ch["id"],
                            "term": kt["term"],
                            "def_en": kt["definition_en"],
                            "def_ur": kt["definition_ur_hi"],
                        })
                    for t in sec.get("tools_and_technologies", []):
                        if t not in all_tools:
                            all_tools.append(t)

# Hand-crafted high-precision bilingual quizzes for foundational chapters C1.1.1 & C1.1.2 & C1.1.3
CUSTOM_QUIZZES = {
    "C1.1.1": [
        {
            "id": "q_C1.1.1_1",
            "question_en": "In the client-server model, what is the primary role of the Server?",
            "question_ur": "Client-server model mein Server ka asal kaam kya hota hai?",
            "options_en": [
                "It runs 24/7 remotely to process requests and return responses",
                "It only renders buttons and colors on the user's phone screen",
                "It replaces the need for any database by storing files in the browser",
                "It measures local temperature without using any network"
            ],
            "options_ur": [
                "Yeh 24/7 remote computer par chalta hai, requests process karta hai aur jawab bhejta hai",
                "Yeh sirf user ke phone screen par buttons aur colors dikhata hai",
                "Yeh database ki zaroorat khatam kar ke browser mein permanent data rakhta hai",
                "Yeh bina network ke khud mausam measure karta hai"
            ],
            "answer": 0,
            "explanation_en": "The Client is the user-facing app/browser, while the Server runs continuously to process business logic, talk to the database, and send responses back.",
            "explanation_ur": "Client user ke paas chalne wala browser/app hai, jabke Server 24/7 chal kar logic process karta hai, database se baat karta hai aur response wapis bhejta hai."
        },
        {
            "id": "q_C1.1.1_2",
            "question_en": "What is an API (Application Programming Interface) in simple terms?",
            "question_ur": "Aasaan alfaaz mein API (Application Programming Interface) kya hai?",
            "options_en": [
                "A physical cable connecting a monitor to a laptop",
                "An agreed contract/menu allowing two programs to exchange data cleanly",
                "A type of database table that deletes data on restart",
                "A Git branch used exclusively for emergency hotfixes"
            ],
            "options_ur": [
                "Ek physical cable jo monitor ko laptop se jodti hai",
                "Ek tay-shuda contract/menu jisse do programs aapas mein safai se data exchange karte hain",
                "Ek database table jo restart par sara data delete kar deti hai",
                "Ek Git branch jo sirf emergency hotfix ke liye hoti hai"
            ],
            "answer": 1,
            "explanation_en": "An API defines clear rules (commonly HTTP/HTTPS requests carrying JSON) so a client can communicate with a server without knowing its internal code.",
            "explanation_ur": "API do software ke darmiyan baat karne ka fix rule (aksar HTTP/HTTPS aur JSON) set karti hai taake andar ka code dekhe bina data exchange ho sake."
        },
        {
            "id": "q_C1.1.1_3",
            "question_en": "Why do modern applications store persistent data in a Database?",
            "question_ur": "Modern apps permanent data ko Database mein kyun save karti hain?",
            "options_en": [
                "So frontend buttons can animate smoothly without CSS",
                "So developers do not need version control like Git",
                "So data survives server restarts and does not disappear",
                "To make JSON text unreadable to servers"
            ],
            "options_ur": [
                "Taake frontend buttons bina CSS ke animate ho sakein",
                "Taake developers ko Git ki zaroorat na pade",
                "Taake server restart hone par bhi data mehfooz rahe aur ud na jaye",
                "Taake JSON text server ko samajh na aaye"
            ],
            "answer": 2,
            "explanation_en": "Memory is temporary. A database stores data persistently on disk so orders, user accounts, and records remain safe after restarts.",
            "explanation_ur": "RAM/memory temporary hoti hai. Database data ko permanently save karta hai taake orders aur accounts restart ke baad bhi mehfooz rahein."
        },
        {
            "id": "q_C1.1.1_4",
            "question_en": "Which lightweight key-value text format is most commonly exchanged over REST APIs?",
            "question_ur": "REST APIs mein data bhejne ke liye sab se aam lightweight key-value format konsa hai?",
            "options_en": [
                "CSS",
                "Cron",
                "SSH",
                "JSON"
            ],
            "options_ur": [
                "CSS",
                "Cron",
                "SSH",
                "JSON"
            ],
            "answer": 3,
            "explanation_en": "JSON (JavaScript Object Notation) uses readable key-value pairs like {\"key\": \"value\"} and is the standard payload format for modern HTTP APIs.",
            "explanation_ur": "JSON ek asaan key-value text format (`{\"key\": \"value\"}`) hai jo modern HTTP APIs mein data bhejne ka standard hai."
        },
        {
            "id": "q_C1.1.1_5",
            "question_en": "What happens behind the scenes when you tap 'Order' in a food delivery app?",
            "question_ur": "Jab aap food delivery app par 'Order' dabate ho to backend mein kya hota hai?",
            "options_en": [
                "The client automatically creates a new Git repository on your phone",
                "The client sends an API call (e.g., POST /orders with JSON) to the server, which updates the database",
                "JSON is compiled into CSS stylesheets to change the button color",
                "The mobile phone acts as a 24/7 cloud data center for all customers"
            ],
            "options_ur": [
                "Client khud-ba-khud aapke phone mein nayi Git repository bana deta hai",
                "Client server ko API call (maslan POST /orders JSON ke saath) bhejta hai, aur server database mein order save karta hai",
                "JSON button ka color badalne ke liye CSS ban jata hai",
                "Mobile phone tamam customers ke liye 24/7 cloud data center ban jata hai"
            ],
            "answer": 1,
            "explanation_en": "When a user taps 'Order', the mobile client sends an API request carrying JSON data to the server, which checks inventory and saves the order in the database.",
            "explanation_ur": "Jab user 'Order' dabata hai, mobile client server ko JSON ke saath API request bhejta hai, server inventory check karta hai aur order database mein save kar deta hai."
        }
    ]
}

def short_clean(text, max_len=140):
    t = re.sub(r"\s+", " ", (text or "").strip())
    if len(t) <= max_len:
        return t
    cut = t[:max_len].rsplit(" ", 1)[0]
    return cut.rstrip(".,;:") + "..."

def pick_distractors(pool, exclude_val, key, count=3):
    candidates = []
    seen = {exclude_val.lower()}
    shuffled = pool[:]
    rng.shuffle(shuffled)
    for item in shuffled:
        val = item if isinstance(item, str) else item[key]
        norm = val.lower().strip()
        if norm and norm not in seen:
            seen.add(norm)
            candidates.append(item)
            if len(candidates) >= count:
                break
    return candidates

def build_quick_check(sec, ch_id, domain_id):
    """Builds 1 sharp inline bilingual knowledge check for each section."""
    kts = sec.get("key_terminology", [])
    if kts:
        kt = kts[0]
        term = kt["term"]
        correct_en = short_clean(kt["definition_en"], 125)
        correct_ur = short_clean(kt["definition_ur_hi"], 125)
        same_dom = [x for x in all_terms if x["domain_id"] == domain_id and x["term"].lower() != term.lower()]
        pool = same_dom if len(same_dom) >= 3 else [x for x in all_terms if x["term"].lower() != term.lower()]
        dists = pick_distractors(pool, kt["definition_en"], "def_en", 3)
        opts = [(correct_en, correct_ur, True)] + [(short_clean(d["def_en"], 125), short_clean(d["def_ur"], 125), False) for d in dists]
        rng.shuffle(opts)
        ans = next(i for i, o in enumerate(opts) if o[2])
        return {
            "question_en": f"Which statement best describes '{term}'?",
            "question_ur": f"'{term}' ki sab se behtar tareef konsi hai?",
            "options_en": [o[0] for o in opts],
            "options_ur": [o[1] for o in opts],
            "answer": ans,
            "explanation_en": f"{term}: {kt['definition_en']}",
            "explanation_ur": f"{term}: {kt['definition_ur_hi']}"
        }
    # Fallback: subtopic identification
    subs = sec.get("subtopics", [])
    correct_en = f"It covers {subs[0]}" if subs else short_clean(sec["explanations_en"], 110)
    correct_ur = f"Is mein {subs[0]} shaamil hai" if subs else short_clean(sec["explanations_ur_hi"], 110)
    other_secs = [s for s in all_sections_meta if s["section_id"] != sec["id"] and s["subtopics"]]
    dists = pick_distractors(other_secs, sec["title_en"], "title_en", 3)
    opts = [(correct_en, correct_ur, True)] + [
        (f"It primarily focuses on {d['subtopics'][0]}", f"Is ka buniyadi focus {d['subtopics'][0]} par hai", False)
        for d in dists
    ]
    rng.shuffle(opts)
    ans = next(i for i, o in enumerate(opts) if o[2])
    return {
        "question_en": f"What is a core focus of '{sec['title_en']}'?",
        "question_ur": f"'{sec['title_ur_hi']}' ka buniyadi focus kya hai?",
        "options_en": [o[0] for o in opts],
        "options_ur": [o[1] for o in opts],
        "answer": ans,
        "explanation_en": short_clean(sec["explanations_en"], 180),
        "explanation_ur": short_clean(sec["explanations_ur_hi"], 180)
    }

def build_chapter_quiz(ch, ch_id, domain_id):
    """Builds 5 distinct, grounded bilingual MCQs per chapter."""
    if ch_id in CUSTOM_QUIZZES:
        return CUSTOM_QUIZZES[ch_id]

    questions = []
    used_terms = set()

    # Gather chapter terms, tools, sections
    ch_terms = []
    ch_tools = []
    ch_secs = ch["sections"]
    for s in ch_secs:
        for kt in s.get("key_terminology", []):
            ch_terms.append((kt, s))
        for t in s.get("tools_and_technologies", []):
            if t not in ch_tools:
                ch_tools.append(t)

    # 1. Term-to-definition questions (up to 3)
    for kt, s in ch_terms:
        if len(questions) >= 3:
            break
        term = kt["term"]
        if term.lower() in used_terms:
            continue
        used_terms.add(term.lower())
        same_dom = [x for x in all_terms if x["domain_id"] == domain_id and x["term"].lower() != term.lower()]
        pool = same_dom if len(same_dom) >= 3 else [x for x in all_terms if x["term"].lower() != term.lower()]
        dists = pick_distractors(pool, kt["definition_en"], "def_en", 3)
        opts = [(short_clean(kt["definition_en"], 120), short_clean(kt["definition_ur_hi"], 120), True)] + [
            (short_clean(d["def_en"], 120), short_clean(d["def_ur"], 120), False) for d in dists
        ]
        rng.shuffle(opts)
        ans = next(i for i, o in enumerate(opts) if o[2])
        questions.append({
            "id": f"q_{ch_id}_{len(questions)+1}",
            "question_en": f"In the context of '{s['title_en']}', what is '{term}'?",
            "question_ur": f"'{s['title_ur_hi']}' ke hawale se '{term}' kya hota hai?",
            "options_en": [o[0] for o in opts],
            "options_ur": [o[1] for o in opts],
            "answer": ans,
            "explanation_en": f"{term}: {kt['definition_en']}",
            "explanation_ur": f"{term}: {kt['definition_ur_hi']}"
        })

    # 2. Definition-to-term questions (up to 1)
    for kt, s in ch_terms:
        if len(questions) >= 4:
            break
        term = kt["term"]
        if term.lower() in used_terms:
            continue
        used_terms.add(term.lower())
        same_dom = [x for x in all_terms if x["domain_id"] == domain_id and x["term"].lower() != term.lower()]
        pool = same_dom if len(same_dom) >= 3 else [x for x in all_terms if x["term"].lower() != term.lower()]
        dists = pick_distractors(pool, term, "term", 3)
        opts = [(term, term, True)] + [(d["term"], d["term"], False) for d in dists]
        rng.shuffle(opts)
        ans = next(i for i, o in enumerate(opts) if o[2])
        questions.append({
            "id": f"q_{ch_id}_{len(questions)+1}",
            "question_en": f"Which term matches this definition: \"{short_clean(kt['definition_en'], 135)}\"?",
            "question_ur": f"Is tareef se konsa term match karta hai: \"{short_clean(kt['definition_ur_hi'], 135)}\"?",
            "options_en": [o[0] for o in opts],
            "options_ur": [o[1] for o in opts],
            "answer": ans,
            "explanation_en": f"'{term}' is defined as: {kt['definition_en']}",
            "explanation_ur": f"'{term}' ka matlab hai: {kt['definition_ur_hi']}"
        })

    # 3. Tools/Technologies question if still < 5
    if len(questions) < 5 and ch_tools:
        tool = ch_tools[0]
        owner_sec = next((s for s in ch_secs if tool in s.get("tools_and_technologies", [])), ch_secs[0])
        other_secs = [s for s in all_sections_meta if s["chapter_id"] != ch_id]
        dists = pick_distractors(other_secs, owner_sec["title_en"], "title_en", 3)
        opts = [(owner_sec["title_en"], owner_sec["title_ur_hi"], True)] + [
            (d["title_en"], d["title_ur"], False) for d in dists
        ]
        rng.shuffle(opts)
        ans = next(i for i, o in enumerate(opts) if o[2])
        questions.append({
            "id": f"q_{ch_id}_{len(questions)+1}",
            "question_en": f"Which lesson in this chapter directly uses or discusses '{tool}'?",
            "question_ur": f"Is chapter ka konsa lesson seedha '{tool}' istemal ya discuss karta hai?",
            "options_en": [o[0] for o in opts],
            "options_ur": [o[1] for o in opts],
            "answer": ans,
            "explanation_en": f"'{tool}' is covered in '{owner_sec['title_en']}' ({owner_sec['id']}).",
            "explanation_ur": f"'{tool}' ko '{owner_sec['title_ur_hi']}' ({owner_sec['id']}) mein cover kiya gaya hai."
        })

    # 4. Fill remaining slots up to 5 with Section concept/subtopic questions
    sec_idx = 0
    while len(questions) < 5:
        s = ch_secs[sec_idx % len(ch_secs)]
        sec_idx += 1
        subs = s.get("subtopics", [])
        if subs and sec_idx <= len(ch_secs) * 2:
            sub = subs[(len(questions)) % len(subs)]
            other_secs = [x for x in all_sections_meta if x["chapter_id"] != ch_id and x["subtopics"]]
            dists = pick_distractors(other_secs, sub, "title_en", 3)
            # Pick distinct subtopics as distractors
            d_subs = []
            seen_d = {sub.lower()}
            for d in dists:
                cand = d["subtopics"][0]
                if cand.lower() not in seen_d:
                    seen_d.add(cand.lower())
                    d_subs.append(cand)
            while len(d_subs) < 3:
                fallback = f"Unrelated module topic #{len(d_subs)+1}"
                d_subs.append(fallback)
            opts = [(sub, sub, True)] + [(x, x, False) for x in d_subs]
            rng.shuffle(opts)
            ans = next(i for i, o in enumerate(opts) if o[2])
            questions.append({
                "id": f"q_{ch_id}_{len(questions)+1}",
                "question_en": f"Which of the following is a key subtopic covered in '{s['title_en']}'?",
                "question_ur": f"In mein se konsa subtopic '{s['title_ur_hi']}' mein cover kiya gaya hai?",
                "options_en": [o[0] for o in opts],
                "options_ur": [o[1] for o in opts],
                "answer": ans,
                "explanation_en": f"'{s['title_en']}' covers: {', '.join(subs)}.",
                "explanation_ur": f"'{s['title_ur_hi']}' mein yeh topics shaamil hain: {', '.join(subs)}."
            })
        else:
            # Explanation-matching fallback
            other_secs = [x for x in all_sections_meta if x["chapter_id"] != ch_id]
            dists = pick_distractors(other_secs, s["title_en"], "title_en", 3)
            opts = [(s["title_en"], s["title_ur_hi"], True)] + [(d["title_en"], d["title_ur"], False) for d in dists]
            rng.shuffle(opts)
            ans = next(i for i, o in enumerate(opts) if o[2])
            questions.append({
                "id": f"q_{ch_id}_{len(questions)+1}",
                "question_en": f"Which concept matches this explanation: \"{short_clean(s['explanations_en'], 140)}\"?",
                "question_ur": f"Yeh explanation kis concept ki hai: \"{short_clean(s['explanations_ur_hi'], 140)}\"?",
                "options_en": [o[0] for o in opts],
                "options_ur": [o[1] for o in opts],
                "answer": ans,
                "explanation_en": f"This describes '{s['title_en']}' ({s['id']}).",
                "explanation_ur": f"Yeh '{s['title_ur_hi']}' ({s['id']}) ki wazahat hai."
            })

    return questions[:5]

# Assemble output
domains_summary = []
chapters_flat = []

for d in raw["domains"]:
    d_ch_ids = []
    d_sec_count = 0
    for lp in d["learning_paths"]:
        for m in lp["modules"]:
            for ch in m["chapters"]:
                ch_index = len(chapters_flat)
                ch_id = ch["id"]
                d_ch_ids.append(ch_id)

                sections_out = []
                for sec in ch["sections"]:
                    d_sec_count += 1
                    sections_out.append({
                        "id": sec["id"],
                        "title_en": sec["title_en"],
                        "title_ur": sec["title_ur_hi"],
                        "priority": sec.get("priority", "Essential"),
                        "source_refs": sec.get("source_refs", []),
                        "tools": sec.get("tools_and_technologies", []),
                        "subtopics": sec.get("subtopics", []),
                        "explanation_en": sec.get("explanations_en", ""),
                        "explanation_ur": sec.get("explanations_ur_hi", ""),
                        "examples_en": sec.get("practical_examples", {}).get("en", []),
                        "examples_ur": sec.get("practical_examples", {}).get("ur_hi", []),
                        "key_terminology": [
                            {
                                "term": kt["term"],
                                "def_en": kt["definition_en"],
                                "def_ur": kt["definition_ur_hi"],
                            }
                            for kt in sec.get("key_terminology", [])
                        ],
                        "prerequisites": sec.get("prerequisites", []),
                        "further_learning": sec.get("further_learning_topics", []),
                        "domain_connections": sec.get("domain_connections", []),
                        "quick_check": build_quick_check(sec, ch_id, d["id"]),
                    })

                quiz = build_chapter_quiz(ch, ch_id, d["id"])

                # Build concise bilingual learning objectives from section titles
                obj_en = [f"Understand {s['title_en']}" for s in ch["sections"]]
                obj_ur = [f"{s['title_ur_hi']} ko samajhna" for s in ch["sections"]]

                chapters_flat.append({
                    "index": ch_index,
                    "id": ch_id,
                    "title_en": ch["title_en"],
                    "title_ur": ch["title_ur_hi"],
                    "domain_id": d["id"],
                    "domain_order": d["order"],
                    "domain_title_en": d["title_en"],
                    "domain_title_ur": d["title_ur_hi"],
                    "persona": d.get("persona", ""),
                    "lp_id": lp["id"],
                    "lp_title_en": lp["title_en"],
                    "lp_title_ur": lp["title_ur_hi"],
                    "lp_goal_en": lp.get("goal_en", ""),
                    "lp_goal_ur": lp.get("goal_ur_hi", ""),
                    "module_id": m["id"],
                    "module_title_en": m["title_en"],
                    "module_title_ur": m["title_ur_hi"],
                    "objectives_en": obj_en,
                    "objectives_ur": obj_ur,
                    "sections": sections_out,
                    "quiz": quiz,
                })

    domains_summary.append({
        "id": d["id"],
        "order": d["order"],
        "title_en": d["title_en"],
        "title_ur": d["title_ur_hi"],
        "persona": d.get("persona", ""),
        "overview_en": d.get("overview_en", ""),
        "overview_ur": d.get("overview_ur_hi", ""),
        "chapter_ids": d_ch_ids,
        "section_count": d_sec_count,
    })

payload = {
    "metadata": raw["metadata"],
    "domains": domains_summary,
    "chapters": chapters_flat,
}

with open(OUT, "w", encoding="utf-8") as f:
    f.write("// Auto-generated from ebook_data.json by build_data.py\n")
    f.write("window.EBOOK_CURRICULUM = ")
    json.dump(payload, f, ensure_ascii=False, separators=(",", ":"))
    f.write(";\n")

print(f"Generated {OUT}")
print(f"Domains: {len(domains_summary)}")
print(f"Chapters: {len(chapters_flat)}")
print(f"Sections: {sum(len(c['sections']) for c in chapters_flat)}")
print(f"Quiz questions: {sum(len(c['quiz']) for c in chapters_flat)}")
print(f"Quick checks: {sum(1 for c in chapters_flat for s in c['sections'] if s.get('quick_check'))}")
print(f"Size: {os.path.getsize(OUT):,} bytes")
