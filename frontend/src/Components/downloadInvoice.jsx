import React from 'react';
import PurchaseInvoice from './invoice';
import { PDFDownloadLink } from '@react-pdf/renderer';
const LinkStyles={
    fontSize: "1.2rem",
    textDecoration: "none",
    color: "#003366",
    textUnderlineOffset: "5px"
}
const PurchaseInvoiceDownload = () => {
    const userId = localStorage.getItem("userId")

    return (
        <div>
            <PDFDownloadLink
                document={<PurchaseInvoice userId={userId} />}
                fileName="invoice.pdf"
            >
                {({ blob, url, loading, error }) =>
                    loading ? 'Generating Invoice...' : <p style={LinkStyles}>Download Invoice</p>
                }
            </PDFDownloadLink>
        </div>
    );
};

export default PurchaseInvoiceDownload;
