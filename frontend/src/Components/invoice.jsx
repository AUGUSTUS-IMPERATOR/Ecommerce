import React, { useEffect, useState } from 'react';
import { Document, Page, Text, View, StyleSheet, Image } from '@react-pdf/renderer';
import paid from "../imgs/paid.jpg";

const PurchaseInvoice = ({ userId }) => {
    const [purchaseData, setPurchaseData] = useState(null);

    useEffect(() => {
        const fetchPurchaseData = async () => {
            try {
                const response = await fetch(`http://localhost:8080/purchase/latestUserPurchase/${userId}`);
                const data = await response.json();
                setPurchaseData(data);
            } catch (error) {
                console.error("Error fetching purchase data:", error);
            }
        };

        fetchPurchaseData();
    }, [userId]);

    if (!purchaseData) {
        return <div>Loading...</div>;
    }

    return <InvoiceDocument purchaseData={purchaseData} />;
};

const styles = StyleSheet.create({
    page: {
        flexDirection: 'column',
        padding: 20,
        position: 'relative'
    },
    section: {
        marginBottom: 10,
    },
    header: {
        fontSize: 18,
        marginBottom: 20,
        textAlign: 'center'
    },
    table: {
        display: "table",
        width: "auto",
        margin: 10,
        borderStyle: "solid",
        borderWidth: 1,
        borderRightWidth: 0,
        borderBottomWidth: 0
    },
    tableRow: {
        flexDirection: "row"
    },
    tableColHeader: {
        width: "16.6%", // Adjusted for six columns
        borderStyle: "solid",
        borderWidth: 1,
        borderLeftWidth: 0,
        borderTopWidth: 0,
        backgroundColor: "#003366",
        color: "#DCDCDC",
        padding: 8,
        fontSize: 12
    },
    tableCol: {
        width: "16.6%",
        borderStyle: "solid",
        borderWidth: 1,
        borderLeftWidth: 0,
        borderTopWidth: 0,
        padding: 8,
        fontSize: 10
    },
    tableCell: {
        margin: "auto",
        fontSize: 10
    },
    paid: {
        position: 'absolute',
        width: '100%',
        top: '10%',
        left: 0,
        zIndex: 1,
        opacity: 0.5,
    },
    textStyle: {
        fontSize: 12, // Adjusted for consistency
        fontWeight: "bold",
        lineHeight: 1.5
    }
});

const InvoiceDocument = ({ purchaseData }) => (
    <Document>
        <Page size="A4" style={styles.page}>
            <Image style={styles.paid} src={paid} />
            <Text style={styles.header}>Purchase Invoice</Text>
            <View style={styles.section}>
                <Text style={styles.textStyle}>User: {purchaseData.user.firstname} {purchaseData.user.lastname}</Text>
                <Text style={styles.textStyle}>Purchase Date: {new Date(purchaseData.purchaseDate).toLocaleDateString()}</Text>
            </View>
            <View style={styles.table}>
                <View style={styles.tableRow}>
                    <Text style={styles.tableColHeader}>Product</Text>
                    <Text style={styles.tableColHeader}>Category</Text>
                    <Text style={styles.tableColHeader}>Brand</Text>
                    <Text style={styles.tableColHeader}>Price</Text>
                    <Text style={styles.tableColHeader}>Quantity</Text>
                    <Text style={styles.tableColHeader}>Total</Text>
                </View>
                {purchaseData.purchasedItems.map(item => (
                    <View style={styles.tableRow} key={item.id}>
                        <Text style={styles.tableCol}>{item.product.name}</Text>
                        <Text style={styles.tableCol}>{item.product.category}</Text>
                        <Text style={styles.tableCol}>{item.product.brand}</Text>
                        <Text style={styles.tableCol}>${item.product.price.toFixed(2)}</Text>
                        <Text style={styles.tableCol}>{item.quantity}</Text>
                        <Text style={styles.tableCol}>${(item.product.price * item.quantity).toFixed(2)}</Text>
                    </View>
                ))}
            </View>
            <View style={styles.section}>
                <Text style={styles.textStyle}>Total Amount: ${purchaseData.totalAmount.toFixed(2)}</Text>
            </View>
        </Page>
    </Document>
);

export default PurchaseInvoice;
