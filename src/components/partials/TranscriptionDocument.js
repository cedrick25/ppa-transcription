import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';
import dayjs from 'dayjs';

const TranscriptionDocument = ({ 
    title = 'Transcript', 
    statements
}) => {
    const styles = StyleSheet.create({
        page: {
            flexDirection: 'row',
            padding: '30px',
        },
        section: {
            margin: 10,
            padding: 10,
            flexGrow: 1,
        },
        row: {
            paddingTop: '20px',
            paddingBottom: '20px',
            display: 'flex',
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
        person: {
            color: '#4B5563',
            fontSize: '10px',
            fontWeight: 'bold',
        },
        statement: {
            color: '#111827',
            fontSize: '12px',
            marginLeft: '10px',
        },
    });

    return (
        <Document title={title}>
            <Page size="A4" style={styles.page}>
                <View style={styles.section}>
                    {
                        statements 
                        && Array.isArray(statements)
                        && statements.map(statement => {
                            const {
                                statement_id,
                                created_at,
                                transcription,
                                first_name,
                                last_name,
                            } = statement;

                            return (
                                <View key={statement_id} style={styles.row} wrap={false}>
                                    <View style={styles.leftColumn}>
                                        <Text style={styles.person}>{`${first_name} ${last_name}`}</Text>
                                        <Text style={styles.date}>{dayjs(created_at).format('MMM DD, YYYY h:mm A')}</Text>
                                    </View>
                                    <View style={styles.rightColumn}>
                                        <Text style={styles.statement}>{transcription}</Text>
                                    </View>
                                </View>
                            );
                        })
                    }
                </View>
            </Page>
        </Document>
    );

};

export default TranscriptionDocument;