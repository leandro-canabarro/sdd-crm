export type ErrorCode = 'INVALID_INPUT' | 'NOT_FOUND' | 'INVALID_TRANSITION' | 'INTERNAL';

const statusByCode: Record<ErrorCode, number> = {
  INVALID_INPUT: 400,
  NOT_FOUND: 404,
  INVALID_TRANSITION: 409,
  INTERNAL: 500
};

export class AppError extends Error {
  readonly status: number;
  constructor(readonly code: ErrorCode, message: string) {
    super(message);
    this.status = statusByCode[code];
  }
}
