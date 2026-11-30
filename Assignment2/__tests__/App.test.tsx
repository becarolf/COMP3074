/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';
import { Text, TextInput } from 'react-native';

jest.mock('react-native-safe-area-context', () =>
  require('react-native-safe-area-context/jest/mock').default,
);

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});

test('calculates regular pay and overtime, and checks invalid input', async () => {
  let screen: ReactTestRenderer.ReactTestRenderer;
  await ReactTestRenderer.act(() => {
    screen = ReactTestRenderer.create(<App />);
  });

  const fields = screen!.root.findAllByType(TextInput);
  const calculate = screen!.root.findAll(node => node.props.accessibilityRole === 'button' && typeof node.props.onPress === 'function')[0];
  const text = () => screen!.root.findAllByType(Text).map(item => item.props.children.flat?.(Infinity).join('') ?? item.props.children);

  await ReactTestRenderer.act(() => calculate.props.onPress());
  expect(text()).toContain('Enter valid, non-negative numbers in all fields.');

  await ReactTestRenderer.act(() => {
    fields[0].props.onChangeText('40');
    fields[1].props.onChangeText('20');
    fields[2].props.onChangeText('10');
  });
  await ReactTestRenderer.act(() => calculate.props.onPress());
  expect(text()).toEqual(expect.arrayContaining(['Pay: $800.00', 'Overtime pay: $0.00', 'Total pay: $800.00', 'Tax: $80.00']));

  await ReactTestRenderer.act(() => fields[0].props.onChangeText('45'));
  await ReactTestRenderer.act(() => calculate.props.onPress());
  expect(text()).toEqual(expect.arrayContaining(['Pay: $800.00', 'Overtime pay: $150.00', 'Total pay: $950.00', 'Tax: $80.00']));

  await ReactTestRenderer.act(() => fields[2].props.onChangeText('101'));
  await ReactTestRenderer.act(() => calculate.props.onPress());
  expect(text()).toContain('Enter valid numbers. Tax must be between 0 and 100.');
  expect(text()).not.toContain('Total pay: $950.00');
});
