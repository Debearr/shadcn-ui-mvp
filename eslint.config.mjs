import eslintConfigNext from "eslint-config-next"

const config = [
  {
    ignores: ["**/.next/**", "**/node_modules/**", "**/dist/**"],
  },
  ...eslintConfigNext,
]

export default config

