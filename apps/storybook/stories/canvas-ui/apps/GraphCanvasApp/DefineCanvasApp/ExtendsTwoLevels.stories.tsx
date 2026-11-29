/**
 * **Refused: an app extends one level only.** `TriageApp` already extends
 * `DemoApp`, so an app that extends `TriageApp` throws when it is defined;
 * the story shows the message.
 */

import type { Meta, StoryObj } from '@storybook/react-vite';
import { defineCanvasApp } from '@invana/canvas-ui';
import { Alert, AlertDescription, AlertTitle } from '@invana/ui';

import { TriageApp } from './demoApps';

const meta: Meta = { title: 'canvas-ui/apps/GraphCanvasApp/DefineCanvasApp/ExtendsTwoLevels' };
export default meta;
type Story = StoryObj;

function refusal(): string {
  try {
    defineCanvasApp({ id: 'nested', extends: TriageApp });
    return 'Defined — expected a refusal';
  } catch (error) {
    return (error as Error).message;
  }
}

export const ExtendsTwoLevels: Story = {
  render: () => (
    <div className="p-4">
      <Alert tone="destructive">
        <AlertTitle>defineCanvasApp refused</AlertTitle>
        <AlertDescription>{refusal()}</AlertDescription>
      </Alert>
    </div>
  ),
};
