import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type ComplaintInput, type UpdateComplaintStatusRequest } from "@shared/routes";

// GET /api/complaints
export function useComplaints() {
  return useQuery({
    queryKey: [api.complaints.list.path],
    queryFn: async () => {
      const res = await fetch(api.complaints.list.path, { credentials: "include" });
      if (!res.ok) throw new Error('Failed to fetch complaints');
      return api.complaints.list.responses[200].parse(await res.json());
    },
  });
}

// GET /api/complaints/:id
export function useComplaint(id: number) {
  return useQuery({
    queryKey: [api.complaints.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.complaints.get.path, { id });
      const res = await fetch(url, { credentials: "include" });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error('Failed to fetch complaint');
      return api.complaints.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

// POST /api/complaints
export function useCreateComplaint() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: ComplaintInput) => {
      const validated = api.complaints.create.input.parse(data);
      const res = await fetch(api.complaints.create.path, {
        method: api.complaints.create.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.complaints.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error('Failed to create complaint');
      }
      return api.complaints.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.complaints.list.path] });
    },
  });
}

// PATCH /api/complaints/:id/status
export function useUpdateComplaintStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: number, status: string }) => {
      const url = buildUrl(api.complaints.updateStatus.path, { id });
      const res = await fetch(url, {
        method: api.complaints.updateStatus.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
        credentials: "include",
      });

      if (!res.ok) {
        throw new Error('Failed to update status');
      }
      return api.complaints.updateStatus.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.complaints.list.path] });
    },
  });
}
