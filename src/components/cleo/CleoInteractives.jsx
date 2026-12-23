import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export const ChoiceGroup = ({ choices = [], onChoice }) => (
  <div className="flex flex-wrap gap-2 mt-3">
    {choices.map((choice, i) => (
      <Button
        key={i}
        variant="outline"
        size="sm"
        className="h-auto min-h-9 whitespace-normal rounded-full border-violet-200 bg-white text-left text-violet-700 hover:bg-violet-50 hover:text-violet-800"
        onClick={() => onChoice?.(choice.value ?? choice)}
      >
        {choice.label ?? choice}
      </Button>
    ))}
  </div>
);

export const ComparisonCard = ({ items = [], title }) => (
  <Card className="my-2">
    <CardContent className="pt-4">
      {title && <p className="font-medium text-sm mb-2">{title}</p>}
      {items.map((item, i) => (
        <div key={i} className="text-sm py-1 border-b last:border-0">{item.label || item}</div>
      ))}
    </CardContent>
  </Card>
);

export const RiskAlert = ({ risk }) => (
  <Card className="my-2 border-violet-200 bg-violet-50">
    <CardContent className="pt-4">
      <p className="text-sm text-violet-900">{typeof risk === 'string' ? risk : risk?.message || risk?.label}</p>
    </CardContent>
  </Card>
);
