export interface Request {
  id: string;
  title: string;
  description: string;
  category: RequestCategory;
  createdAt: Date;
}

export const RequestCategory = {
  BUG: 'bug',
  FEATURE: 'feature',
  SUPPORT: 'support',
  OTHER: 'other'
} as const;

export type RequestCategory = typeof RequestCategory[keyof typeof RequestCategory];

export interface CreateRequestDto {
  title: string;
  description: string;
  category: RequestCategory;
}

export interface UpdateRequestDto extends Partial<CreateRequestDto> {}

