const fs = require('fs')

// Fix Mission.tsx - add 'use client' at top
const mission = fs.readFileSync('src/components/Mission.tsx', 'utf8')
if (!mission.startsWith("'use client'")) {
  fs.writeFileSync('src/components/Mission.tsx', "'use client'\n" + mission)
  console.log('Fixed Mission.tsx')
}

// Fix Events.tsx - add 'use client' at top
const events = fs.readFileSync('src/components/Events.tsx', 'utf8')
if (!events.startsWith("'use client'")) {
  fs.writeFileSync('src/components/Events.tsx', "'use client'\n" + events)
  console.log('Fixed Events.tsx')
}

// Fix Testimonials.tsx - add 'use client' at top
const test = fs.readFileSync('src/components/Testimonials.tsx', 'utf8')
if (!test.startsWith("'use client'")) {
  fs.writeFileSync('src/components/Testimonials.tsx', "'use client'\n" + test)
  console.log('Fixed Testimonials.tsx')
}

console.log('All files fixed! Your site should load now.')
