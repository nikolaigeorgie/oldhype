import React from 'react';
import renderer from 'react-test-renderer';
import FullScreenSpinningLoader from '../index';

test('Snapshot of FullScreenSpinningLoader not animating', () => {
  const tree = renderer
    .create(<FullScreenSpinningLoader isVisible={false} />)
    .toJSON();
  expect(tree).toMatchSnapshot();
});
