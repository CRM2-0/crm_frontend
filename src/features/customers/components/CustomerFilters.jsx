import { Box } from "@mui/material";
import DateComponent from "@/components/form/DateComponent";
import DropDown from "@/components/form/DropDown";
import ButtonComponent from "@/components/form/ButtonComponent";
import status from "../../../assets/icons/status.svg";
import branch from "../../../assets/icons/buildings.svg";
import sales from "../../../assets/icons/person.svg";
import source from "../../../assets/icons/source.svg";
const emptyFilters = {
  search: "",
  dateFrom: "",
  dateTo: "",
  status: "",
  branch: "",
  person: "",
  source: "",
  sortOrder: "desc",
};

export default function CustomerFilters({ filters, onChange }) {
  const update = (field) => (event) =>
    onChange({ ...filters, [field]: event.target.value });
  const reset = () => onChange(emptyFilters);
  return (
    <Box className="flex flex-wrap items-center gap-3 rounded-lg bg-white p-3 shadow-crm">
      <DateComponent
        label="From"
        name="dateFrom"
        value={filters.dateFrom}
        onChange={update("dateFrom")}
        size="small"
        sx={{ width: { xs: "calc(50% - 4px)", sm: 150 } }}
      />
      <DateComponent
        label="To"
        name="dateTo"
        value={filters.dateTo}
        onChange={update("dateTo")}
        size="small"
        sx={{ width: { xs: "calc(50% - 4px)", sm: 150 } }}
      />
      <DropDown
        name="status"
        value={filters.status}
        icon={status}
        placeholder={"Status"}
        onChange={update("status")}
        data={["", "PENDING", "IN_PROGRESS", "CONVERTED", "LOST", "NEW"].map(
          (value, index) => ({
            value,
            name: [
              "All status",
              "Pending",
              "In progress",
              "Converted",
              "Lost",
              "New",
            ][index],
          }),
        )}
        valueKey="value"
        sx={{ minWidth: 120 }}
      />
      <DropDown
        name="branch"
        value={filters.branch}
        placeholder={"Branch"}
        onChange={update("branch")}
        icon={branch}
        data={[
          { name: "All branches", value: "" },
          ...["Chennai", "Salem", "Trichy", "Coimbatore", "Madurai"].map(
            (value) => ({ value, name: value }),
          ),
        ]}
        valueKey="value"
        sx={{ minWidth: 130 }}
      />
      <DropDown
        name="person"
        value={filters.person}
        placeholder={"Canvasser"}
        onChange={update("person")}
        icon={sales}
        data={[
          { name: "All people", value: "" },
          ...["A. Arun", "S. Devi", "M. Selvan"].map((value) => ({
            value,
            name: value,
          })),
        ]}
        valueKey="value"
        sx={{ minWidth: 140 }}
      />
      <DropDown
        name="source"
        value={filters.source}
        placeholder={"Source"}
        onChange={update("source")}
        icon={source}
        data={[
          { name: "All sources", value: "" },
          ...[
            "Canvasser",
            "Referral",
            "Digital",
            "Walk-in",
            "Entity customer",
          ].map((value) => ({ value, name: value })),
        ]}
        valueKey="value"
        sx={{ minWidth: 130 }}
      />
      {/* <Button
        variant="outlined"
        size="small"
        startIcon={<FilterListOutlinedIcon />}
        onClick={() =>
          onChange({
            ...filters,
            sortOrder: filters.sortOrder === "asc" ? "desc" : "asc",
          })
        }
      >
        {filters.sortOrder === "asc" ? "Low to High" : "High to Low"}
      </Button> */}
      <ButtonComponent
        label="Reset Filter"
        width="120px"
        height="40px"
        onClick={reset}
        border={"1.5px solid #E3E6EC"}
      />
    </Box>
  );
}
