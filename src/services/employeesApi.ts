import axios, { type AxiosAdapter } from "axios";
import { employees } from "../mock/employees";
import type {
  Employee,
  EmployeeQuery,
  EmployeeResponse,
  EmployeeRole,
  EmployeeSortField,
} from "../types/employee";

const networkDelay = 420;

const departments = [
  ...new Set(employees.map((employee) => employee.department)),
].sort();
const roles = [
  ...new Set(employees.map((employee) => employee.role)),
].sort() as EmployeeRole[];

const mockEmployeeAdapter: AxiosAdapter = async (config) => {
  await new Promise((resolve) => {
    window.setTimeout(resolve, networkDelay);
  });

  const query = config.params as EmployeeQuery;
  const normalizedSearch = query.search.trim().toLowerCase();

  let filteredRows = employees.filter((employee) => {
    const matchesSearch = normalizedSearch
      ? [
          employee.id,
          employee.firstName,
          employee.lastName,
          employee.email,
          employee.role,
          employee.department,
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalizedSearch)
      : true;

    const matchesDepartment =
      query.departments.length === 0 ||
      query.departments.includes(employee.department);
    const matchesRole = query.role ? employee.role === query.role : true;

    return matchesSearch && matchesDepartment && matchesRole;
  });

  if (query.sortField && query.sortDirection) {
    filteredRows = sortEmployees(
      filteredRows,
      query.sortField,
      query.sortDirection,
    );
  }

  const start = query.page * query.pageSize;
  const rows = filteredRows.slice(start, start + query.pageSize);

  return {
    data: {
      rows,
      total: filteredRows.length,
      departments,
      roles,
    } satisfies EmployeeResponse,
    status: 200,
    statusText: "OK",
    headers: {},
    config,
    request: {},
  };
};

const api = axios.create({
  adapter: mockEmployeeAdapter,
});

export async function fetchEmployees(
  query: EmployeeQuery,
): Promise<EmployeeResponse> {
  const response = await api.get<EmployeeResponse>("/employees", {
    params: query,
  });
  return response.data;
}

function sortEmployees(
  rows: Employee[],
  field: EmployeeSortField,
  direction: "asc" | "desc",
): Employee[] {
  return [...rows].sort((first, second) => {
    const firstValue = first[field];
    const secondValue = second[field];
    const result = firstValue.localeCompare(secondValue);

    return direction === "asc" ? result : -result;
  });
}
