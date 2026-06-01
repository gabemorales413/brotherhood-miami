const fs = require('fs')

let content = fs.readFileSync('src/content.ts', 'utf8')

// Fix the donation section - replace whatever is there with correct values
content = content.replace(
  /donation:\s*\{[^}]*\}/s,
  `donation: {
    raised: 0,     // How much you have raised so far (enter a number)
    goal:   50000, // Your fundraising goal (enter a number)
  }`
)

fs.writeFileSync('src/content.ts', content)
console.log('Fixed! donation section restored.')
console.log('')
console.log('IMPORTANT: The "goal" field only accepts NUMBERS.')
console.log('Example:  raised: 5000,')
console.log('Example:  goal: 50000,')
console.log('NOT:      goal: What the Lord Wills,')
