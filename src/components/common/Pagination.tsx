import { useNavigate } from "react-router-dom";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

interface PaginateProps {
  pages: number;
  page: number;
  isAdmin?: boolean;
  isSeller?: boolean;
  keyword?: string;
}

const Paginate = ({
  pages = 1,
  page = 1,
  isAdmin = false,
  isSeller = false,
}: PaginateProps) => {
  const navigate = useNavigate();

  const getPageLink = (pageNum: number): string => {
    if (isAdmin) {
      return `/admin/productlist/${pageNum}`;
    }
    if (isSeller) {
      return `/vendor/productlist/${pageNum}`;
    }
    return `/products/page/${pageNum}`;
  };

  const handlePageClick = (pageNum: number) => {
    navigate(getPageLink(pageNum));
    window.scrollTo(0, 0);
  };

  if (!pages || pages <= 1) return null;

  const prevPage = page > 1 ? page - 1 : null;
  const nextPage = page < pages ? page + 1 : null;

  return (
    <div className="flex justify-center my-8">
      <Pagination>
        <PaginationContent>
          {/* Previous Button */}
          {prevPage ? (
            <PaginationItem>
              <PaginationPrevious
                onClick={() => handlePageClick(prevPage)}
                className="cursor-pointer"
              />
            </PaginationItem>
          ) : (
            <PaginationItem>
              <PaginationPrevious className="pointer-events-none opacity-50" />
            </PaginationItem>
          )}

          {/* Page Numbers */}
          {[...Array(pages).keys()].map((x) => {
            const pageNum = x + 1;
            const isActive = pageNum === page;

            return (
              <PaginationItem key={pageNum}>
                <PaginationLink
                  onClick={() => handlePageClick(pageNum)}
                  isActive={isActive}
                  className={`cursor-pointer ${
                    isActive
                      ? "bg-black text-white border-black hover:bg-black hover:text-white"
                      : "hover:bg-gray-100"
                  }`}
                >
                  {pageNum}
                </PaginationLink>
              </PaginationItem>
            );
          })}

          {/* Next Button */}
          {nextPage ? (
            <PaginationItem>
              <PaginationNext
                onClick={() => handlePageClick(nextPage)}
                className="cursor-pointer"
              />
            </PaginationItem>
          ) : (
            <PaginationItem>
              <PaginationNext className="pointer-events-none opacity-50" />
            </PaginationItem>
          )}
        </PaginationContent>
      </Pagination>
    </div>
  );
};

export default Paginate;
