// free signals: https://194-242-56-10.sslip.io/m/gh
import run from './run';

const fn = async () => {
  await run();
};

// fn().catch(console.error);

const TIME_INTERVAL = 1000 * 60 * 15; // 15 minutes
fn().then(() => {
  setInterval(fn, TIME_INTERVAL);
});
