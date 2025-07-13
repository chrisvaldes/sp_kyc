import { TimeAgoPipePipe } from './timeAgoPipe/time-ago-pipe.pipe';

describe('TimeAgoPipePipe', () => {
  it('create an instance', () => {
    const pipe = new TimeAgoPipePipe();
    expect(pipe).toBeTruthy();
  });
});
