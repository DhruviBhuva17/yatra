import React from 'react';
import { Page, Text, View, Document, StyleSheet, Image } from '@react-pdf/renderer';

// Define styles for the PDF
const styles = StyleSheet.create({
    page: {
        padding: 30,
        backgroundColor: '#ffffff',
        fontFamily: 'Helvetica',
    },
    section: {
        marginBottom: 20,
    },
    headerContainer: {
        flexDirection: 'row',
        marginBottom: 20,
        borderBottom: '2px solid #f97316',
        paddingBottom: 15,
    },
    logoPlaceholder: {
        width: 60,
        height: 60,
        backgroundColor: '#f97316',
        borderRadius: 30,
        marginRight: 15,
    },
    headerText: {
        flex: 1,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#f97316',
        marginBottom: 5,
    },
    subtitle: {
        fontSize: 12,
        color: '#666',
    },
    journeySummary: {
        marginTop: 10,
        marginBottom: 15,
        padding: 12,
        backgroundColor: '#fff8f0',
        borderRadius: 5,
        borderLeft: '4px solid #f97316',
    },
    journeyRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 5,
    },
    locationContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
        marginBottom: 15,
        backgroundColor: '#f8fafc',
        padding: 15,
        borderRadius: 5,
    },
    stationBox: {
        flex: 1,
        padding: 10,
    },
    stationName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#0f172a',
    },
    stationTime: {
        fontSize: 14,
        color: '#f97316',
        fontWeight: 'bold',
        marginTop: 5,
    },
    stationDate: {
        fontSize: 10,
        color: '#64748b',
        marginTop: 2,
    },
    durationBox: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
    },
    duration: {
        fontSize: 12,
        color: '#64748b',
    },
    journeyDetails: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 15,
    },
    detailBox: {
        width: '50%',
        flexDirection: 'row',
        marginBottom: 10,
        paddingRight: 10,
    },
    detailIcon: {
        width: 16,
        height: 16,
        marginRight: 5,
    },
    detailLabel: {
        fontSize: 10,
        color: '#64748b',
    },
    detailValue: {
        fontSize: 12,
        color: '#0f172a',
        fontWeight: 'bold',
        marginLeft: 5,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#0f172a',
        marginBottom: 10,
        marginTop: 5,
        backgroundColor: '#f1f5f9',
        padding: 8,
        borderRadius: 3,
    },
    passengerTable: {
        marginVertical: 10,
    },
    tableHeader: {
        flexDirection: 'row',
        backgroundColor: '#f97316',
        padding: 8,
        marginBottom: 5,
    },
    tableHeaderCell: {
        color: 'white',
        fontSize: 10,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    tableRow: {
        flexDirection: 'row',
        borderBottomColor: '#e2e8f0',
        borderBottomWidth: 1,
        padding: 8,
    },
    tableCell: {
        fontSize: 10,
        textAlign: 'center',
        color: '#334155',
    },
    col1: { width: '20%' },
    col2: { width: '8%' },
    col3: { width: '10%' },
    col4: { width: '15%' },
    col5: { width: '17%' },
    col6: { width: '17%' },
    col7: { width: '13%' },
    footer: {
        marginTop: 20,
        borderTopWidth: 1,
        borderTopColor: '#e2e8f0',
        paddingTop: 15,
    },
    footerText: {
        fontSize: 9,
        color: '#64748b',
        textAlign: 'center',
        marginBottom: 5,
    },
    paymentDetails: {
        marginTop: 15,
        padding: 10,
        backgroundColor: '#f8fafc',
        borderRadius: 5,
    },
    paymentTitle: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#0f172a',
        marginBottom: 5,
    },
    paymentRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 3,
    },
    paymentLabel: {
        fontSize: 10,
        color: '#64748b',
    },
    paymentValue: {
        fontSize: 10,
        color: '#0f172a',
        fontWeight: 'bold',
    },
    totalAmount: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#f97316',
        textAlign: 'right',
        marginTop: 5,
    },
    pnrHighlight: {
        backgroundColor: '#fff8f0',
        padding: 10,
        borderRadius: 5,
        marginVertical: 10,
        borderLeft: '4px solid #f97316',
    },
    pnrLabel: {
        fontSize: 10,
        color: '#64748b',
    },
    pnrValue: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#f97316',
    },
    importantNote: {
        fontSize: 9,
        color: '#dc2626',
        marginTop: 15,
        fontStyle: 'italic',
    },
    watermark: {
        position: 'absolute',
        color: '#f1f5f9',
        fontSize: 120,
        opacity: 0.2,
        transform: 'rotate(-45deg)',
        left: 100,
        top: 300,
        fontWeight: 'bold',
    },
});

const TicketDocument = ({ bookingDetails, pnrNo }) => {
    // Format date in a readable format
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    // Format time for display
    const formatTime = (timeString) => {
        return timeString || 'N/A';
    };

    return (
        <Document>
            <Page size="A4" style={styles.page}>
                {/* Background watermark */}
                <Text style={styles.watermark}>E-TICKET</Text>

                {/* Header */}
                <View style={styles.headerContainer}>
                    <View style={styles.logoPlaceholder}></View>
                    <View style={styles.headerText}>
                        <Text style={styles.title}>E-Ticket / Reservation</Text>
                        <Text style={styles.subtitle}>This electronic document is a valid proof of reservation</Text>
                    </View>
                </View>

                {/* PNR Highlight */}
                <View style={styles.pnrHighlight}>
                    <Text style={styles.pnrLabel}>PNR NUMBER</Text>
                    <Text style={styles.pnrValue}>{pnrNo || 'N/A'}</Text>
                </View>

                {/* Journey Summary */}
                <View style={styles.journeySummary}>
                    <View style={styles.journeyRow}>
                        <Text style={{ fontSize: 14, fontWeight: 'bold', color: '#0f172a' }}>
                            {bookingDetails?.trainNo || 'N/A'} • {bookingDetails?.trainName || 'N/A'}
                        </Text>
                        <Text style={{ fontSize: 12, color: '#64748b' }}>
                            {formatDate(bookingDetails?.dateOfJourney)}
                        </Text>
                    </View>
                    <Text style={{ fontSize: 12, color: '#64748b' }}>
                        Class: {bookingDetails?.className || 'N/A'}
                    </Text>
                </View>

                {/* Station Info */}
                <View style={styles.locationContainer}>
                    <View style={styles.stationBox}>
                        <Text style={styles.stationName}>{bookingDetails?.source || 'N/A'}</Text>
                        <Text style={styles.stationTime}>{formatTime(bookingDetails?.departureTime)}</Text>
                        <Text style={styles.stationDate}>{formatDate(bookingDetails?.dateOfJourney)}</Text>
                    </View>

                    <View style={styles.durationBox}>
                        <Text style={styles.duration}>
                            Duration: {`${bookingDetails?.duration?.hours || "00"}h ${bookingDetails?.duration?.minutes || "00"}m`}
                        </Text>
                    </View>

                    <View style={[styles.stationBox, { alignItems: 'flex-end' }]}>
                        <Text style={styles.stationName}>{bookingDetails?.destination || 'N/A'}</Text>
                        <Text style={styles.stationTime}>{formatTime(bookingDetails?.arrivalTime)}</Text>
                        <Text style={styles.stationDate}>{formatDate(bookingDetails?.dateOfJourney)}</Text>
                    </View>
                </View>

                {/* Ticket Details */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Booking Details</Text>
                    <View style={styles.journeyDetails}>
                        <View style={styles.detailBox}>
                            <Text style={styles.detailLabel}>Booking Date:</Text>
                            <Text style={styles.detailValue}>
                                {formatDate(bookingDetails?.bookingDate)}
                            </Text>
                        </View>
                        <View style={styles.detailBox}>
                            <Text style={styles.detailLabel}>Transaction ID:</Text>
                            <Text style={styles.detailValue}>{bookingDetails?.paymentId || 'N/A'}</Text>
                        </View>
                    </View>
                </View>

                {/* Passenger Details */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Passenger Details</Text>
                    {bookingDetails?.passengerDetails?.length > 0 ? (
                        <View style={styles.passengerTable}>
                            <View style={styles.tableHeader}>
                                <Text style={[styles.tableHeaderCell, styles.col1]}>Name</Text>
                                <Text style={[styles.tableHeaderCell, styles.col2]}>Age</Text>
                                <Text style={[styles.tableHeaderCell, styles.col3]}>Gender</Text>
                                <Text style={[styles.tableHeaderCell, styles.col4]}>Type</Text>
                                <Text style={[styles.tableHeaderCell, styles.col5]}>Booking Status</Text>
                                <Text style={[styles.tableHeaderCell, styles.col6]}>Current Status</Text>
                                <Text style={[styles.tableHeaderCell, styles.col7]}>Seat No</Text>
                            </View>

                            {bookingDetails.passengerDetails[0].map((passenger, idx) => (
                                <View key={idx} style={[styles.tableRow, idx % 2 === 0 ? { backgroundColor: '#f8fafc' } : {}]}>
                                    <Text style={[styles.tableCell, styles.col1]}>{passenger?.name || 'N/A'}</Text>
                                    <Text style={[styles.tableCell, styles.col2]}>{passenger?.age || 'N/A'}</Text>
                                    <Text style={[styles.tableCell, styles.col3]}>{passenger?.gender || 'N/A'}</Text>
                                    <Text style={[styles.tableCell, styles.col4]}>{passenger?.passengerType || 'N/A'}</Text>
                                    <Text style={[styles.tableCell, styles.col5]}>{passenger?.bookingStatus || 'N/A'}</Text>
                                    <Text style={[styles.tableCell, styles.col6]}>{passenger?.currentStatus || 'N/A'}</Text>
                                    <Text style={[styles.tableCell, styles.col7]}>{passenger?.seatNo || '-'}</Text>
                                </View>
                            ))}
                        </View>
                    ) : (
                        <Text style={{ fontSize: 10, color: '#64748b', fontStyle: 'italic' }}>
                            No passenger details available
                        </Text>
                    )}
                </View>

                {/* Payment Details */}
                <View style={styles.paymentDetails}>
                    <Text style={styles.paymentTitle}>Payment Summary</Text>
                    <View style={styles.paymentRow}>
                        <Text style={styles.paymentLabel}>Total Fare:</Text>
                        <Text style={styles.paymentValue}>{bookingDetails?.totalFare || 'N/A'} Rs.</Text>
                    </View>
                    <Text style={styles.totalAmount}>₹ {bookingDetails?.totalFare || 'N/A'}</Text>
                </View>

                {/* Important note */}
                <Text style={styles.importantNote}>
                    * This e-ticket is valid with an ID proof in original. Please carry the ID proof whose number is mentioned above.
                </Text>

                {/* Footer */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        This is a computer-generated document and does not require a physical signature.
                    </Text>
                    <Text style={styles.footerText}>
                        For any assistance, please call our customer care at 1800-XXX-XXXX or email at support@example.com
                    </Text>
                </View>
            </Page>
        </Document>
    );
};

export default TicketDocument;