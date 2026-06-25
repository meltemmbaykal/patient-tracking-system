import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { useTranslation } from "react-i18next";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { Patient } from "../types/Patient";
import { formatDate } from "../utils/date";
import { getDepartmentLabel } from "../utils/departmentMap";
import { getStatusLabel } from "../utils/statusMap";
import { getPriorityLabel } from "../utils/priority";
import i18n from "../i18n";
import { Chip, Stack } from "@mui/material";
import { getTagColor, getTagLabel } from "../utils/tagMap";

interface Props {
  patients: Patient[];
  onEdit: (patient: Patient) => void;
  onDelete: (patient: Patient) => void;
}

const PatientTable = ({ patients, onEdit, onDelete }: Props) => {
  const { t } = useTranslation();

  const columns: GridColDef[] = [
    {
      field: "id",
      headerName: t("table.id"),
      flex: 1,
    },

    {
      field: "fullName",
      headerName: t("table.fullName"),

      flex: 1,
    },

    {
      field: "birthDate",
      headerName: t("table.birthDate"),
      flex: 1,
      valueFormatter: (value) => formatDate(value),
    },
    {
      field: "appointmentDate",
      headerName: t("table.appointmentDate"),
      flex: 1,
      valueFormatter: (value) => formatDate(value),
    },

    {
      field: "department",
      headerName: t("table.department"),
      flex: 1,
      valueFormatter: (value) => getDepartmentLabel(value, t),
    },
    {
      field: "status",
      headerName: t("table.status"),
      flex: 1,
      valueFormatter: (value) => getStatusLabel(value, t),
    },

    {
      field: "priority",
      headerName: t("table.priority"),
      flex: 1,
      valueFormatter: (value) => getPriorityLabel(value, t),
    },

    {
      field: "tags",
      headerName: t("table.tags"),
      flex: 2,
      sortable: false,
      renderCell: ({ row }) => (
        <Stack
          direction="row"
          spacing={0.5}
          sx={{
            flexWrap: "wrap",
            gap: 0.5,
            alignItems: "center",
            height: "100%",
          }}
        >
          {row.tags.map((tag: string) => (
            <Chip
              key={tag}
              label={getTagLabel(tag, t)}
              size="small"
              sx={{
                backgroundColor: getTagColor(tag),
                color: "#fff",
                fontWeight: 500,
              }}
            />
          ))}
        </Stack>
      ),
    },
    {
      field: "diagnosis",
      headerName: t("table.diagnosis"),
      flex: 1,
      renderCell: ({ row }) =>
        i18n.language === "tr" ? row.diagnosis_tr : row.diagnosis_en,
    },
    {
      field: "actions",
      headerName: t("table.actions"),
      sortable: false,
      filterable: false,
      flex: 1,
      renderCell: (params) => (
        <>
          <IconButton color="primary" onClick={() => onEdit(params.row)}>
            <EditIcon />
          </IconButton>

          <IconButton color="error" onClick={() => onDelete(params.row)}>
            <DeleteIcon />
          </IconButton>
        </>
      ),
    },
  ];

  return (
    <DataGrid
      rows={patients}
      columns={columns}
      localeText={{
        noRowsLabel: t("noRows"),
      }}
      rowHeight={60}
      autoHeight
      hideFooterSelectedRowCount
      initialState={{
        pagination: {
          paginationModel: {
            pageSize: 10,
          },
        },
      }}
      sx={{
        border: "2px solid #d8d6d6",
        borderRadius: 2,
        mx: "25px",
        backgroundColor: "white",
      }}
    />
  );
};

export default PatientTable;
