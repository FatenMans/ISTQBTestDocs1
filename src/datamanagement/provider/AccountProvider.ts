import * as fs from 'fs';
import * as path from 'path';
import { Account } from '../type/Account';

export class AccountProvider {
  static fetch(type: string): Account {
    throw new Error('Method not implemented.');
  }
  private static INSTANCE: AccountProvider;
  private data: Record<string, any>;
  public LAST: Account | null = null;

  private constructor() {
    this.data = this.loadData();
  }

  public static getInstance(): AccountProvider {
    if (!this.INSTANCE) {
      this.INSTANCE = new AccountProvider();
    }
    return this.INSTANCE;
  }

  private loadData(): Record<string, any> {
    const filePath = path.resolve(
      './ressource/datasource/account.json'
    );

    if (!fs.existsSync(filePath)) {
      throw new Error(`Accounts file not found: ${filePath}`);
    }

    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  }

  public fetch(reference: string): Account {
    const data = this.data[reference];

    if (!data) {
      throw new Error(`Account '${reference}' not found`);
    }

    this.LAST = new Account(data);
    return this.LAST;
  }
}
