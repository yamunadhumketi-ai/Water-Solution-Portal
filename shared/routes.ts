import { z } from 'zod';
import { insertComplaintSchema, complaints } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  complaints: {
    list: {
      method: 'GET' as const,
      path: '/api/complaints' as const,
      responses: {
        200: z.array(z.custom<typeof complaints.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/complaints/:id' as const,
      responses: {
        200: z.custom<typeof complaints.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/complaints' as const,
      input: insertComplaintSchema,
      responses: {
        201: z.custom<typeof complaints.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    updateStatus: {
      method: 'PATCH' as const,
      path: '/api/complaints/:id/status' as const,
      input: z.object({ status: z.string() }),
      responses: {
        200: z.custom<typeof complaints.$inferSelect>(),
        400: errorSchemas.validation,
        404: errorSchemas.notFound,
      },
    }
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type ComplaintInput = z.infer<typeof api.complaints.create.input>;
export type ComplaintResponse = z.infer<typeof api.complaints.create.responses[201]>;
export type ComplaintsListResponse = z.infer<typeof api.complaints.list.responses[200]>;
export type ValidationError = z.infer<typeof errorSchemas.validation>;
export type NotFoundError = z.infer<typeof errorSchemas.notFound>;
export type InternalError = z.infer<typeof errorSchemas.internal>;
