// free signals: https://194-242-56-10.sslip.io/m/gh
import alpaca from './alpaca';
import { parseResponseObject } from './helpers';

export const getAccount = async () => {
  const response = await alpaca.getAccount();
  const account = parseResponseObject(response);
  return account;
};

export const getBuyingPower = async () => {
  const account = await getAccount();
  return account.cash;
};
