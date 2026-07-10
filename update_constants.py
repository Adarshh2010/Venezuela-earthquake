import re

with open("lib/constants.ts", "r") as f:
    content = f.read()

mapping = [
    # Hero
    (r"heroImage:.*", 'heroImage: "/images/hero-1.jpg",'),
    
    # Impact (if any in constants) - Wait, IMPACT_CATEGORIES doesn't have images in constants.ts
    
    # Updates Page
    (r"title: 'Death Toll Rises to 3,535'.*?image:.*?,", "title: 'Death Toll Rises to 3,535',\\n    image: '/images/damage-1.jpg',"),
    (r"title: 'UN Launches \$50 Million Appeal'.*?image:.*?,", "title: 'UN Launches $50 Million Appeal',\\n    image: '/images/hero-2.jpg',"),
    (r"title: '12,800\+ People in Emergency Shelters'.*?image:.*?,", "title: '12,800+ People in Emergency Shelters',\\n    image: '/images/shelter-1.jpg',"),
    (r"title: 'Medical Crisis in Northern Hospitals'.*?image:.*?,", "title: 'Medical Crisis in Northern Hospitals',\\n    image: '/images/medical-1.jpg',"),
    (r"title: 'Water Systems Restored in 3 Sectors'.*?image:.*?,", "title: 'Water Systems Restored in 3 Sectors',\\n    image: '/images/supplies-4.jpg',"),
    (r"title: '60,000 Buildings Destroyed'.*?image:.*?,", "title: '60,000 Buildings Destroyed',\\n    image: '/images/damage-2.jpg',"),
    (r"title: 'Psychological Support Centers Open'.*?image:.*?,", "title: 'Psychological Support Centers Open',\\n    image: '/images/people-2.jpg',"),
    (r"title: 'International Teams Begin Rubble Removal'.*?image:.*?,", "title: 'International Teams Begin Rubble Removal',\\n    image: '/images/reconstruction-1.jpg',"),
    (r"title: 'Food Security Crisis Declared'.*?image:.*?,", "title: 'Food Security Crisis Declared',\\n    image: '/images/supplies-1.jpg',"),
    (r"title: 'Missing Persons Network Restored'.*?image:.*?,", "title: 'Missing Persons Network Restored',\\n    image: '/images/rescue-1.jpg',"),
    (r"title: 'Schools Closed Indefinitely'.*?image:.*?,", "title: 'Schools Closed Indefinitely',\\n    image: '/images/damage-3.jpg',"),
    (r"title: 'First Aftershock Deaths Reported'.*?image:.*?,", "title: 'First Aftershock Deaths Reported',\\n    image: '/images/damage-4.jpg',"),

    # Human Stories
    (r"name: 'Maria Elena García'.*?image:.*?,", "name: 'Maria Elena García',\\n    image: '/images/people-3.jpg',"),
    (r"name: 'Diego Reyes Martínez'.*?image:.*?,", "name: 'Diego Reyes Martínez',\\n    image: '/images/rescue-2.jpg',"),
    (r"name: 'Rosa Santos Mendoza'.*?image:.*?,", "name: 'Rosa Santos Mendoza',\\n    image: '/images/people-4.jpg',"),
    
    # Team Members
    (r"name: 'Dr. Sarah Chen'.*?image:.*?,", "name: 'Dr. Sarah Chen',\\n    image: '/images/medical-2.jpg',"),
    (r"name: 'Carlos Mendoza'.*?image:.*?,", "name: 'Carlos Mendoza',\\n    image: '/images/rescue-3.jpg',"),
    (r"name: 'Elena Rodriguez'.*?image:.*?,", "name: 'Elena Rodriguez',\\n    image: '/images/medical-3.jpg',")
]

for pattern, replacement in mapping:
    content = re.sub(pattern, replacement, content, flags=re.DOTALL | re.MULTILINE)

# Also fix TEAM_MEMBERS specifically if it fails due to formatting
# It might be easier to just do a simple replacement if the regex missed anything
# We'll see after running it.

with open("lib/constants.ts", "w") as f:
    f.write(content)
