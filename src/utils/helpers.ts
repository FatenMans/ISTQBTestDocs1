import * as RandomStringUtils from "randomstring";

export function generateEmail(): string {
  const timestamp = Date.now();
  return `auto_${timestamp}@maildrop.cc`;
}

export function generateUserId(): string {
  const random = RandomStringUtils.generate({
    length: 6,
    charset: "alphabetic",
    capitalization: "lowercase",
  });

  return `user_${Date.now()}_${random}`;
}
