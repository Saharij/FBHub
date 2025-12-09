import { useMemo, useState } from "react";
import { AllCommunityModule, ColDef, ModuleRegistry } from "ag-grid-community";
import { WorldIcon } from "../assets/icons/WorldIcon";
import { AgGridReact } from "ag-grid-react";

import { LeaguesListItem } from "../api";

ModuleRegistry.registerModules([AllCommunityModule]);

interface GridExampleProps {
  rowData: LeaguesListItem[] | null | undefined;
}

type RowData = {
  countryName: string;
  countryCode: string;
  leagueId: number;
  leagueName: string;
  leagueLogo: string;
};

const columns: ColDef<RowData>[] = [
  { field: "countryName", headerName: "Country", flex: 1 },
  { field: "leagueName", headerName: "League", flex: 1 },
];

export function DataGrid({ rowData: leagues }: GridExampleProps) {
  const rowData = useMemo(() => {
    if (!leagues) {
      return [];
    }

    return leagues.map((item) => ({
      countryName: item.country.name,
      countryCode: item.country.code,
      leagueId: item.league.id,
      leagueName: item.league.name,
      leagueLogo: item.league.logo,
    }));
  }, [leagues]);

  const columnDefs: ColDef<RowData>[] = useMemo(() => {
    return columns.map((item) => {
      if (item.field === "countryName") {
        return {
          ...item,
          cellRenderer: (params: any) => {
            const flagUrl = params.data.countryCode
              ? `https://images.weserv.nl/?url=media.api-sports.io/flags/${params.data.countryCode.toLowerCase()}.svg`
              : undefined;

            return (
              <span
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                {params.data.countryName === "World" ? (
                  <WorldIcon />
                ) : (
                  <img
                    src={flagUrl}
                    alt={params.value}
                    style={{ width: 24, height: 24, objectFit: "contain" }}
                  />
                )}

                {params.value}
              </span>
            );
          },
        };
      }

      if (item.field === "leagueName") {
        return {
          ...item,
          cellRenderer: (params: any) => {
            const proxiedUrl = `https://images.weserv.nl/?url=media.api-sports.io/football/leagues/${params.data.leagueId}.png`;

            return (
              <span
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <img
                  src={proxiedUrl}
                  alt={params.value}
                  style={{ width: 24, height: 24, objectFit: "contain" }}
                />
                {params.value}
              </span>
            );
          },
        };
      }

      return item;
    });
  }, []);

  return (
    <div style={{ height: "600px", width: "100%" }}>
      <AgGridReact rowData={rowData} columnDefs={columnDefs} />
    </div>
  );
}
