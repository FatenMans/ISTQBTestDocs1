import * as RandomStringUtils from 'randomstring';
import { generateEmail } from '../../utils/helpers';

export class Account {
  username!: string;
  password!: string;
  confirmPassword!: string;
  firstName!: string;
  lastName!: string;
  email!: string;
  phone!: string;
  address1!: string;
  city!: string;
  state!: string;
  zip!: string;
  country!: string;
constructor(data: any) {
  this.username = Account.replaceRandomString(
    data.userId ?? data.username ?? ''
  );

  this.password = data.password ?? '';
  this.confirmPassword = data.confirmPassword ?? '';
  this.firstName = data.firstName ?? '';
  this.lastName = data.lastName ?? '';
  this.email = data.email === 'GENERATE'
    ? generateEmail()
    : data.email;

  this.phone = data.phone ?? '';
  this.address1 = data.address1 ?? '';
  this.city = data.city ?? '';
  this.state = data.state ?? '';
  this.zip = data.zip ?? '';
  this.country = data.country ?? '';
}


  private static replaceUniqueToken(value: string): string {
    if (!value) return value;
    const token = Date.now().toString();
    return value.replace(/#UNIQUETOKEN#/g, token);
  }

  private static replaceRandomString(value: string): string {
    if (!value) return value;
    const random = RandomStringUtils.generate({
      length: 8,
      charset: 'alphabetic',
      capitalization: 'lowercase',
    });
    return value.replace(/#RANDOMSTRING#/g, random);
  }
}
