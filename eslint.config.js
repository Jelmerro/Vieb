import eslintConfig, {JS} from "eslint-config"

eslintConfig[JS].rules["n/global-require"] = "off"
eslintConfig[JS].rules["unicorn/prefer-module"] = "off"
eslintConfig[JS].rules["unicorn/prefer-top-level-await"] = "off"
eslintConfig[eslintConfig.length] = {"ignores": ["app/colors/tinted.json"]}

export {default} from "eslint-config"
