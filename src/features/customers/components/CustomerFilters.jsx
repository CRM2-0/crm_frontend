import { Box } from "@mui/material";
import DateComponent from "@/components/form/DateComponent";
import DropDown from "@/components/form/DropDown";
import ButtonComponent from "@/components/form/ButtonComponent";
import status from "../../../assets/icons/status.svg";
import branch from "../../../assets/icons/buildings.svg";
import sales from "../../../assets/icons/person.svg";
import source from "../../../assets/icons/source.svg";
import prize from "../../../assets/icons/prize-badge.svg"
import chits from "../../../assets/icons/arcticons.svg"
const emptyFilters = {
  search: "",
  dateFrom: "",
  dateTo: "",
  branch: "",
  chit_id: "",
  canvasser: "",
  status: "",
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
        name="chit_id"
        value={filters.chit_id}
        placeholder={"Chit ID"}
        onChange={update("chit_id")}
        icon={chits}
        data={[
          { name: "All", value: "" },
          ...["MC1L/2026/0001", "MC1L/2026/0002", "MC1L/2026/0003"].map(
            (value) => ({
              value,
              name: value,
            }),
          ),
        ]}
        valueKey="value"
        sx={{ minWidth: 140 }}
      />
      <DropDown
        name="canvasser"
        value={filters.canvasser}
        placeholder={"Canvasser"}
        onChange={update("canvasser")}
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
        name="prize"
        value={filters.prize}
        placeholder={"Prize Catagory"}
        onChange={update("prize")}
        icon={prize}
        data={[
          { name: "All", value: "" },
          ...["Prize", "Non-Prize"].map((value) => ({ value, name: value })),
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
