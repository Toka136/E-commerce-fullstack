"use client";
import Pagination from "@mui/material/Pagination";
import { PaginationItem } from "@mui/material";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  searchParams?: Record<string, string | string[] | undefined>;
}

export default function CustomPagination({
  currentPage,
  totalPages,
  searchParams = {},
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const createPageURL = (pageNumber: number | null) => {
    if (!pageNumber) return "#";
    const params = new URLSearchParams(searchParams as Record<string, string>);
    params.set("currentPage", pageNumber.toString());
    return `?${params.toString()}`;
  };

  return (
    <div className="mt-8 flex justify-center">
      <Pagination
        count={totalPages}
        page={currentPage}
        shape="rounded"
        renderItem={(item) => (
          <PaginationItem
            component={Link}
            href={createPageURL(item.page)}
            slots={{ previous: ChevronLeft, next: ChevronRight }}
            {...item}
            sx={{
              minWidth: 36,
              height: 36,
              borderRadius: "9999px",
              fontWeight: 600,
              fontSize: "0.875rem",
              color: "#64748B",
              border: "1px solid #E2E8F0",
              backgroundColor:
                item.type === "page" || item.type === "previous" || item.type === "next"
                  ? "#F7FBFE"
                  : "transparent",
              "&:hover": {
                backgroundColor: "#0B66D0",
                borderColor: "#0B66D0",
                color: "#ffffff",
              },
              "&.Mui-selected": {
                backgroundColor: "#0B66D0",
                borderColor: "#0B66D0",
                color: "#ffffff",
                "&:hover": {
                  backgroundColor: "#0953A8",
                  borderColor: "#0953A8",
                },
              },
              "&.Mui-disabled": {
                opacity: 0.4,
              },
            }}
          />
        )}
      />
    </div>
  );
}