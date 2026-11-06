import { consumeChallenge } from "../services/captchaStore.js";

export const verifyCaptcha = (req, res, next) => {
  const result = consumeChallenge(req.body?.captchaId, req.body?.captchaText);
  if (!result.ok) {
    return res.status(400).json({ message: result.message });
  }
  return next();
};
