import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';
import dayjs from 'dayjs';

const TranscriptionDocument = ({ 
    title = 'Transcript', 
    statements 
}) => {
    const styles = StyleSheet.create({
        page: {
            flexDirection: 'row',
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
            // textAlign: 'right',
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
                        && statements.map(statement => {
                            const {
                                S_ID,
                                S_CREATED_AT,
                                S_TRANSCRIPTION,
                                UAD_FNAME,
                                UAD_LNAME,
                            } = statement;

                            return (
                                <View key={S_ID} style={styles.row} wrap={false}>
                                    <View style={styles.leftColumn}>
                                        <Text style={styles.person}>{`${UAD_FNAME} ${UAD_LNAME}`}</Text>
                                        <Text style={styles.date}>{dayjs(S_CREATED_AT).format('MMM DD, YYYY h:mm A')}</Text>
                                    </View>
                                    <View style={styles.rightColumn}>
                                        <Text style={styles.statement}>{S_TRANSCRIPTION}</Text>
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