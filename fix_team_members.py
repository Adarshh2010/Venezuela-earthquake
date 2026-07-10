import re

with open("lib/constants.ts", "r") as f:
    content = f.read()

new_team_members = """export const TEAM_MEMBERS = [
  {
    name: 'Dr. Sarah Chen',
    role: 'Medical Director',
    image: '/images/medical-2.jpg',
    bio: 'Leading the emergency medical response teams across 5 temporary hospitals.',
    email: 'schen@humanitarian.org',
    social: {
      twitter: '#',
      linkedin: '#'
    }
  },
  {
    name: 'Carlos Mendoza',
    role: 'Field Operations',
    image: '/images/rescue-3.jpg',
    bio: 'Coordinating search and rescue teams and managing heavy machinery deployment.',
    email: 'cmendoza@humanitarian.org',
    social: {
      twitter: '#',
      linkedin: '#'
    }
  },
  {
    name: 'Elena Rodriguez',
    role: 'Logistics Coordinator',
    image: '/images/medical-3.jpg',
    bio: 'Ensuring clean water, food, and medical supplies reach the most affected zones.',
    email: 'erodriguez@humanitarian.org',
    social: {
      twitter: '#',
      linkedin: '#'
    }
  }
];"""

content = re.sub(r'export const TEAM_MEMBERS = \[.*?\];', new_team_members, content, flags=re.DOTALL)

with open("lib/constants.ts", "w") as f:
    f.write(content)

