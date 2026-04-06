from sqlalchemy.orm import Session

from .models import Course, Lesson


def seed_if_empty(db: Session) -> None:
    if db.query(Course).first():
        return

    items: list[tuple[dict, list[dict]]] = [
        (
            {
                "title": "Web Foundations",
                "summary": "HTML, CSS, and how the browser works — from zero to your first page.",
                "description": (
                    "This course walks you through the building blocks of the modern web. "
                    "You will structure documents with HTML, style them with CSS, and understand "
                    "how browsers fetch and render pages."
                ),
                "instructor": "Sam Rivera",
                "duration_mins": 240,
                "level": "Beginner",
                "thumbnail_hue": 28,
            },
            [
                {
                    "title": "How the web works",
                    "order_index": 0,
                    "duration_mins": 20,
                    "content": (
                        "## Clients and servers\n\nWhen you open a site, your **browser** asks a "
                        "**server** for files. The server responds with HTML, CSS, and often data "
                        "from an API.\n\n## Try this\n\nOpen your browser dev tools and watch the "
                        "Network tab while you refresh a page."
                    ),
                },
                {
                    "title": "HTML structure",
                    "order_index": 1,
                    "duration_mins": 35,
                    "content": (
                        "## Semantic markup\n\nUse headings (`h1`–`h6`), paragraphs, lists, and "
                        "landmarks like `main` and `nav` so both people and assistive tech "
                        "understand your page structure."
                    ),
                },
                {
                    "title": "CSS layout basics",
                    "order_index": 2,
                    "duration_mins": 45,
                    "content": (
                        "## Flow and Flexbox\n\nBlock elements stack vertically by default. "
                        "**Flexbox** helps you align items in rows and columns without fragile floats."
                    ),
                },
            ],
        ),
        (
            {
                "title": "Data Literacy for Everyone",
                "summary": "Read charts, question claims, and spot common misunderstandings.",
                "description": (
                    "Numbers show up in headlines every day. This course helps you interpret "
                    "visualizations, understand uncertainty, and ask the right questions before "
                    "trusting an insight."
                ),
                "instructor": "Dr. Mei Chen",
                "duration_mins": 180,
                "level": "Beginner",
                "thumbnail_hue": 160,
            },
            [
                {
                    "title": "Types of data",
                    "order_index": 0,
                    "duration_mins": 25,
                    "content": (
                        "## Categorical vs numeric\n\n**Categorical** data labels groups. "
                        "**Numeric** data can be discrete (counts) or continuous (measurements). "
                        "Picking the wrong chart type often starts here."
                    ),
                },
                {
                    "title": "Reading charts fairly",
                    "order_index": 1,
                    "duration_mins": 30,
                    "content": (
                        "## Axes and baselines\n\nTruncated y-axes can exaggerate differences. "
                        "Always check the scale, units, and what is (and is not) included in the dataset."
                    ),
                },
            ],
        ),
        (
            {
                "title": "JavaScript Essentials",
                "summary": "Variables, functions, and async patterns for web apps.",
                "description": (
                    "A practical introduction to JavaScript focused on skills you will reuse in "
                    "front-end frameworks and small backend scripts."
                ),
                "instructor": "Jordan Okonkwo",
                "duration_mins": 320,
                "level": "Intermediate",
                "thumbnail_hue": 265,
            },
            [
                {
                    "title": "Values and types",
                    "order_index": 0,
                    "duration_mins": 40,
                    "content": (
                        "## Primitives and objects\n\nJS has strings, numbers, booleans, `null`, "
                        "`undefined`, symbols, and BigInt. Everything else is an object, including "
                        "arrays and functions."
                    ),
                },
                {
                    "title": "Functions and scope",
                    "order_index": 1,
                    "duration_mins": 45,
                    "content": (
                        "## Closures\n\nA function can remember variables from where it was created. "
                        "This powers callbacks, event handlers, and module patterns."
                    ),
                },
                {
                    "title": "Promises and async",
                    "order_index": 2,
                    "duration_mins": 50,
                    "content": (
                        "## async/await\n\n`async` functions return Promises. `await` pauses until a "
                        "Promise settles — making asynchronous code easier to read than nested "
                        "`.then()` chains."
                    ),
                },
            ],
        ),
    ]

    for fields, lesson_rows in items:
        course = Course(**fields)
        db.add(course)
        db.flush()
        for L in lesson_rows:
            db.add(Lesson(course_id=course.id, **L))
