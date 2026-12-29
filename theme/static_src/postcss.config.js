// postcss-simple-vars was removed: production builds dropped any rule that used a
// $variable. Use CSS custom properties (--name and var(--name)) instead.
module.exports = {
  plugins: {
    "@tailwindcss/postcss": {},
    "postcss-nested": {}
  },
}
