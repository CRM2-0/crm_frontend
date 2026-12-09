import { Box } from "@mui/material";
import DateComponent from "@/components/form/DateComponent";
import DropDown from "@/components/form/DropDown";
import ButtonComponent from "@/components/form/ButtonComponent";
import branchIcon from "../../../assets/icons/buildings.svg";
import chitIcon from "../../../assets/icons/arcticons.svg";
import salesIcon from "../../../assets/icons/person.svg";
import listIcon from "../../../assets/icons/list-ul.svg";
export const emptyCollectionFilters = {
  dateFrom: "",
  dateTo: "",
  chit_id: "",
  branch: "",
  canvasser: "",
};

export default function CollectionsFilters({
  filters,
  onChange,
  branches,
  chitIds,
  canvassers,
  lists,
}) {
  const update = (field) => (event) =>
    onChange({ ...filters, [field]: event.target.value });

  return (
    <Box className="mb-4 flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 shadow-crm">
      <DateComponent
        label="From"
        name="dateFrom"
        value={filters.dateFrom}
        onChange={update("dateFrom")}
        size="small"
        sx={{ width: { xs: "calc(50% - 6px)", sm: 150 } }}
      />
      <DateComponent
        label="To"
        name="dateTo"
        value={filters.dateTo}
        onChange={update("dateTo")}
        minDate={filters.dateFrom || undefined}
        size="small"
        sx={{ width: { xs: "calc(50% - 6px)", sm: 150 } }}
      />
      <DropDown
        name="chit_id"
        value={filters.chit_id}
        placeholder="Chit ID"
        onChange={update("chit_id")}
        icon={chitIcon}
        data={[
          { name: "All chits", value: "" },
          ...chitIds.map((value) => ({ name: value, value })),
        ]}
        valueKey="value"
        sx={{ minWidth: 140 }}
      />
      <DropDown
        name="branch"
        value={filters.branch}
        placeholder="Branch"
        onChange={update("branch")}
        icon={branchIcon}
        data={[
          { name: "All branches", value: "" },
          ...branches.map((value) => ({ name: value, value })),
        ]}
        valueKey="value"
        sx={{ minWidth: 140 }}
      />
      <DropDown
        name="canvasser"
        value={filters.canvasser}
        placeholder="Canvasser"
        onChange={update("canvasser")}
        icon={salesIcon}
        data={[
          { name: "All canvassers", value: "" },
          ...canvassers.map((value) => ({ name: value, value })),
        ]}
        valueKey="value"
        sx={{ minWidth: 140 }}
      />
      <DropDown
        name="list"
        value={filters.list}
        placeholder="List"
        onChange={update("list")}
        icon={listIcon}
        data={[
          { name: "All List", value: "" },
          ...lists.map((value) => ({ name: value, value })),
        ]}
        valueKey="value"
        sx={{ minWidth: 140 }}
      />
      <ButtonComponent
        label="Reset Filter"
        width="120px"
        height="40px"
        onClick={() => onChange(emptyCollectionFilters)}
        border="1.5px solid #E3E6EC"
      />
    </Box>
  );
}
