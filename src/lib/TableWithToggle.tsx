/**
 * Table component with view toggle functionality
 */

import {
  type ReactNode,
  type HTMLAttributes,
  useState,
  useMemo,
  useEffect,
} from 'react';
import { Table, List } from 'lucide-react';
import { type TypographyTheme } from './typographyThemes';

// Helper functions to extract text from React children
const extractTextFromChildren = (children: ReactNode): string[] => {
  const texts: string[] = [];

  const processNode = (node: ReactNode): void => {
    if (typeof node === 'string') {
      const cleaned = node.replace(/<br\s*\/?>/gi, '\n').trim();
      if (cleaned) texts.push(cleaned);
    } else if (typeof node === 'number') {
      texts.push(node.toString());
    } else if (Array.isArray(node)) {
      node.forEach(processNode);
    } else if (node && typeof node === 'object' && 'props' in node) {
      const nodeProps = node as {
        type?: unknown;
        props?: { children?: ReactNode };
      };
      if (nodeProps.type === 'br') {
        texts.push('\n');
      } else if (nodeProps.props?.children) {
        processNode(nodeProps.props.children);
      }
    }
  };

  processNode(children);
  return texts;
};

const renderCellContent = (text: string) => {
  if (!text) return '';
  if (text.includes('<br') || text.includes('\n')) {
    const parts = text.split(/<br\s*\/?>|\n/gi);
    return parts.map((part, index) => (
      <span key={index}>
        {index > 0 && <br />}
        {part}
      </span>
    ));
  }
  return text;
};

const extractRowsFromChildren = (
  children: ReactNode
): Array<Record<string, string>> => {
  const rows: Array<Record<string, string>> = [];

  const processNode = (node: ReactNode): void => {
    if (Array.isArray(node)) {
      node.forEach(processNode);
    } else if (node && typeof node === 'object' && 'props' in node) {
      const nodeProps = node as {
        type?: unknown;
        props?: { children?: ReactNode; className?: string };
        key?: string;
      };

      const isTr =
        nodeProps.type === 'tr' ||
        nodeProps.key?.includes('tr') ||
        nodeProps.props?.className?.includes('tr');

      if (isTr) {
        // Extract each cell individually to prevent multi-line content from shifting column indexes
        const rawCells = Array.isArray(nodeProps.props?.children)
          ? nodeProps.props.children
          : [nodeProps.props?.children];

        const cells = rawCells.filter(Boolean);
        if (cells.length > 0) {
          const row: Record<string, string> = {};
          cells.forEach((cell, index) => {
            const cellTexts = extractTextFromChildren(cell);
            row[`column_${index}`] = cellTexts
              .join(' ')
              .replace(/\s*\n\s*/g, '\n')
              .trim();
          });
          rows.push(row);
        }
      } else if (nodeProps.props?.children) {
        processNode(nodeProps.props.children);
      }
    }
  };

  processNode(children);
  return rows;
};

// Custom Table Component with view toggle
export const TableWithToggle = ({
  children,
  theme,
  ...props
}: {
  children: ReactNode;
  theme: TypographyTheme;
} & HTMLAttributes<HTMLTableElement>) => {
  const [viewMode, setViewMode] = useState<'table' | 'list'>(() =>
    typeof window !== 'undefined' && window.innerWidth < 640 ? 'list' : 'table'
  );

  // Sync responsive view on resize without triggering cascading setState on initial render
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 640;
      setViewMode(prev =>
        mobile ? 'list' : prev === 'list' && !mobile ? 'table' : prev
      );
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Extract table data for list view
  const tableData = useMemo(() => {
    if (viewMode === 'table') return null;

    const rows: Array<Record<string, string>> = [];
    const headers: string[] = [];

    // Parse the table structure from children
    const processTableElement = (element: ReactNode): void => {
      if (
        typeof element === 'object' &&
        element !== null &&
        'props' in element
      ) {
        const elementProps = element as {
          type?: unknown;
          props?: { children?: ReactNode; className?: string };
          key?: string;
        };

        const isThead =
          elementProps.type === 'thead' ||
          elementProps.key?.includes('thead') ||
          elementProps.props?.className?.includes('thead');
        const isTbody =
          elementProps.type === 'tbody' ||
          elementProps.key?.includes('tbody') ||
          elementProps.props?.className?.includes('tbody');
        const isTr =
          elementProps.type === 'tr' ||
          elementProps.key?.includes('tr') ||
          elementProps.props?.className?.includes('tr');

        if (isThead) {
          const headerCells = extractTextFromChildren(
            elementProps.props?.children
          );
          headers.push(...headerCells);
        } else if (isTbody) {
          const bodyRows = extractRowsFromChildren(
            elementProps.props?.children
          );
          rows.push(...bodyRows);
        } else if (isTr) {
          const rowCells = extractTextFromChildren(
            elementProps.props?.children
          );
          if (rowCells.length > 0) {
            const row: Record<string, string> = {};
            rowCells.forEach((text, index) => {
              row[`column_${index}`] = text;
            });
            rows.push(row);
          }
        } else if (elementProps.props?.children) {
          if (Array.isArray(elementProps.props.children)) {
            elementProps.props.children.forEach(child => {
              processTableElement(child);
            });
          } else {
            processTableElement(elementProps.props.children);
          }
        }
      }
    };

    if (Array.isArray(children)) {
      children.forEach(processTableElement);
    } else {
      processTableElement(children);
    }

    // Map row data to headers
    const mappedRows = rows.map(row => {
      const mappedRow: Record<string, string> = {};
      headers.forEach((header, index) => {
        mappedRow[header] = row[`column_${index}`] || '';
      });
      return mappedRow;
    });

    return { headers, rows: mappedRows };
  }, [children, viewMode]);

  const canRenderList =
    viewMode === 'list' &&
    Boolean(tableData?.headers?.length) &&
    Boolean(tableData?.rows?.length);

  return (
    <div className="mb-6">
      {/* View Toggle Buttons */}
      <div
        className="flex justify-end mb-3 gap-2 print:hidden"
        role="group"
        aria-label="Table display mode"
      >
        <button
          type="button"
          onClick={() => setViewMode('table')}
          aria-pressed={viewMode === 'table'}
          className={`px-3 py-2 min-h-[36px] text-sm font-medium rounded-md transition-colors flex items-center gap-2 cursor-pointer ${
            viewMode === 'table'
              ? 'bg-primary-700 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <Table size={16} aria-hidden="true" />
          Table
        </button>
        <button
          type="button"
          onClick={() => setViewMode('list')}
          aria-pressed={viewMode === 'list'}
          className={`px-3 py-2 min-h-[36px] text-sm font-medium rounded-md transition-colors flex items-center gap-2 cursor-pointer ${
            viewMode === 'list'
              ? 'bg-primary-700 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          <List size={16} aria-hidden="true" />
          List
        </button>
      </div>

      {!canRenderList ? (
        <div
          tabIndex={0}
          role="region"
          aria-label="Scrollable data table"
          className="overflow-x-auto rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 print:overflow-visible print:rounded-none"
        >
          <table
            className={`${theme.components.table} sticky-table`}
            style={
              {
                '--first-col-width': '12rem',
              } as React.CSSProperties
            }
            {...props}
          >
            {children}
          </table>
        </div>
      ) : (
        <div className="space-y-4">
          {tableData!.rows.map((row, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm"
            >
              <dl className="grid gap-3">
                {tableData!.headers.map((header, headerIndex) => (
                  <div
                    key={headerIndex}
                    className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                  >
                    <dt className="font-semibold text-gray-800 text-sm sm:w-1/3 shrink-0">
                      {header}:
                    </dt>
                    <dd className="text-gray-700 text-sm sm:w-2/3 whitespace-pre-line break-words">
                      {renderCellContent(row[header] || '')}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
