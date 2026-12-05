import httpClient from "@/api/httpClient";
export const customerApi = {
  list: ({ signal, ...params }) =>
    httpClient.get("/customers", { params, signal }),
  detailsByApplicantId: (applicantId, { signal } = {}) =>
    httpClient.get(`/customers/${encodeURIComponent(applicantId)}`, { signal }),
  create: (payload) => httpClient.post("/customers", payload),
};
