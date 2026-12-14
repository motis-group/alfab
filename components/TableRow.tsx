'use client';

import styles from '@components/TableRow.module.scss';

import * as React from 'react';
import * as Utilities from '@common/utilities';

type TableRowProps = React.HTMLAttributes<HTMLTableRowElement> & {
  children?: React.ReactNode;
  onOpen?: () => void;
};

const OWN_CONTROLS = 'a, button, input, select, textarea, label, [role="button"]';

const TableRow = ({ children, onOpen, ...rest }: TableRowProps) => {
  return (
    <tr
      className={Utilities.classNames(styles.root, onOpen && styles.opens)}
      tabIndex={0}
      onClick={
        onOpen &&
        ((event) => {
          if (!(event.target as HTMLElement).closest(OWN_CONTROLS)) {
            onOpen();
          }
        })
      }
      onKeyDown={
        onOpen &&
        ((event) => {
          if (event.key === 'Enter' && event.target === event.currentTarget) {
            onOpen();
          }
        })
      }
      {...rest}
    >
      {children}
    </tr>
  );
};

TableRow.displayName = 'TableRow';

export default TableRow;
