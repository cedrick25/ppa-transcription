import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';
import dayjs from 'dayjs';
import htmlParser from './htmlParser';

const MinutesDocument = ({
    title = 'Minutes',
    details
}) => {
    const styles = StyleSheet.create({
        page: {
            flexDirection: 'row',
        },
        leftColumn: {
            width: '100px',
            flexGrow: 0,
        },
        rightColumn: {
            // margin: '10px 0',
            flexGrow: 1,
        },
        date: {
            color: '#6B7280',
            fontSize: '9px',
            marginTop: '1px',
        },
        container: {
            width: '100%',
            display: 'flex',
        },
        section: {
            width: '100%',
            paddingVertical: '20px',
            paddingHorizontal: '40px',
            display: 'flex',
        },
        header: {
            width: '100%',
            paddingVertical: '10px',
            display: 'flex',
            textAlign: 'center',
            margin: 'auto',
        },
        h1: {
            color: '#000',
            fontSize: '11px',
            fontWeight: '900',
            textTransform: 'uppercase',
            marginVertical: '3px',
        },
        p: {
            color: '#333',
            fontSize: '10px',
            fontWeight: 'normal',
            marginVertical: '2px',
        },

    });

    const {
        meeting_name,
        schedule_date,
        schedule_start,
        schedule_end,
        minutes: {
            meeting_venue,
            preliminaries,
            reading,
            remarks,
        }
    } = details;

    return (
        <Document title={title}>
            <Page size="A4" style={styles.page} orientation="landscape">
                <View style={styles.container}>
                    <View style={styles.section}>
                        <View style={styles.header}>
                            <Text style={styles.p}>Department of Justice</Text>
                            <Text style={styles.h1}>Parole and Probation Administration</Text>
                            <Text style={styles.p}>Diliman, Quezon City</Text>
                        </View>
                        <View style={styles.header}>
                            <Text style={styles.h1}>{meeting_name}</Text>
                            <Text style={styles.p}>{`${dayjs(schedule_date).format('MMMM DD, YYYY')} ${dayjs(schedule_date + ' ' + schedule_start).format('h:mm A')} - ${dayjs(schedule_date + ' ' + schedule_end).format('h:mm A')}`}</Text>
                            <Text style={styles.p}>{meeting_venue}</Text>
                        </View>
                    </View>
                    <View style={styles.section}>
                        <View style={styles.p}>
                            <Text style={styles.h1}>I. Preliminaries</Text>
                            {htmlParser(preliminaries)}
                        </View>
                        <View style={styles.p}>
                            <Text style={styles.h1}>Reading of the Minutes of {meeting_name}</Text>
                            {htmlParser(reading)}
                        </View>
                        <View style={styles.p}>
                            {htmlParser(remarks)}
                        </View>
                    </View>
                </View>
            </Page>
        </Document>
    );

};

export default MinutesDocument;