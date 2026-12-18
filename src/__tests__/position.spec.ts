// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { getPositions } from '../position';

jest.mock('@alpacahq/alpaca-trade-api');

describe('getPositions', () => {
  describe('getPositions', () => {
    it('should return array', async () => {
      const positions = await getPositions();
      expect(positions).toBeArray();
    });
  });
});
