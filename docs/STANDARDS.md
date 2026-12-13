# Standards and validation policy

References: ISO/IEC/IEEE 29148 (requirements engineering), ASD-STE100 (technical English), ISO/IEC 25010 (quality model), ISO/IEC/IEEE 15288 and 12207 (lifecycle), ISO/IEC/IEEE 42010 (architecture descriptions), ISO/IEC/IEEE 24765 (vocabulary), RFC 2119 and 8174 (normative keywords). IEEE 830 is a legacy optional profile, not the primary baseline. WCAG 2.2 and OWASP ASVS guide application quality/security.

Before implementing edition-specific rules, identify the applicable edition and obtain authorized reference material. Do not invent clause numbers or redistribute copyrighted text/dictionaries. Maintain a standards register with title, edition, source, access status and applicability. Mark mappings unverified until reviewed against authoritative material. This bootstrap does not include licensed standards or establish conformance.

Each rule has a stable ID, version, source reference (when verified), applicability, severity, detection method, explanation and tests. Classify rules as deterministic, heuristic or human-review-only. Distinguish project policy from normative standards requirements.

Initial deterministic checks: unique requirement IDs, required fields, valid links, missing verification method, missing source, invalid status, missing acceptance criteria according to project policy. Initial advisory checks: vague words, multiple obligations, passive voice, inconsistent terminology, ambiguous pronouns, unquantified quality targets, excessively long sentences. Do not treat heuristic results as proof of nonconformance. Support a project glossary and approved terminology. Full ASD-STE100 dictionary and grammar validation require authorized material and separate verification.

Human review: necessity, feasibility, correctness, completeness, consistency, verifiability, stakeholder agreement and appropriate allocation. Maintain a review checklist and evidence. Report automated findings separately from human assessments. Never generate a formal compliance certificate.
