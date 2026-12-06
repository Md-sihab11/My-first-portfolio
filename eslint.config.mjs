import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
];

<<<<<<< HEAD
export default eslintConfig;
=======
export default eslintConfig;
>>>>>>> a347ecbfb9bfa95b9db680de3e663782a7ee1a27
