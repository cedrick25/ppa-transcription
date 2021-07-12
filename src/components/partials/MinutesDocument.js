import { Page, Text, View, Document, StyleSheet } from '@react-pdf/renderer';
import dayjs from 'dayjs';
// import htmlParser from './htmlParser';

const MinutesDocument = ({
    title = 'Minutes',
    details
}) => {
    const styles = StyleSheet.create({
        page: {
            flexDirection: 'row',
            padding: '30px',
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
            paddingVertical: '10px',
            paddingHorizontal: '40px',
            display: 'flex',
        },
        header: {
            width: '100%',
            paddingBottom: '10px',
            display: 'flex',
            textAlign: 'center',
            margin: 'auto',
        },
        h1: {
            color: '#000',
            fontSize: '10px',
            fontWeight: '900',
            textTransform: 'uppercase',
            marginVertical: '3px',
        },
        h2: {
            color: '#000',
            fontSize: '10px',
            fontWeight: '900',
            marginVertical: '3px',
        },
        h3: {
            color: '#000',
            fontSize: '10px',
            fontWeight: '900',
            marginVertical: '3px',
        },
        p: {
            color: '#333',
            fontSize: '10px',
            fontWeight: 'normal',
            marginVertical: '2px',
        },
        b: {
            color: '#000',
            fontSize: '10px',
            fontWeight: '900',
            marginVertical: '2px',
        },
        tr: {
            width: '100%',
            display: 'flex',
            flexDirection: 'row',
        },
        th: {
            color: '#000',
            fontSize: '10px',
            fontWeight: '900',
            border: '1px solid #000',
            textAlign: 'center',
            width: '33.3%',
            padding: '4px',
        },
        thc: {
            color: '#000',
            fontSize: '10px',
            fontWeight: '900',
            border: '1px solid #000',
            textAlign: 'center',
            width: '33.3%',
            padding: '4px',
            textTransform: 'uppercase',
            margin: '5px',
        },
        td: {
            color: '#333',
            fontSize: '10px',
            fontWeight: '900',
            border: '1px solid #000',
            borderTopWidth: '0',
            textAlign: 'center',
            width: '33.3%',
            display: 'flex',
        },
        tp: {
            color: '#333',
            fontSize: '10px',
            fontWeight: 'normal',
            marginVertical: '2px',
            textAlign: 'left',
            paddingHorizontal: '3px',
            width: '100%',
        },
        tpb: {
            color: '#000',
            fontSize: '10px',
            fontWeight: 'normal',
            marginVertical: '2px',
            textAlign: 'left',
            paddingHorizontal: '3px',
            width: '100%',
        },
        tdBorderLess: {
            color: '#333',
            fontSize: '10px',
            fontWeight: '900',
            textAlign: 'center',
            width: '33.3%',
            display: 'flex',
            paddingHorizontal: '5px',
        },
        sectionH: {
            width: '100%',
            paddingVertical: '10px',
            paddingHorizontal: '40px',
            display: 'flex',
            flexDirection: 'row',
        },
        moderator: {
            width: '33.3%',
        }
    });

    const {
        meeting_name,
        schedule_date,
        schedule_start,
        schedule_end,
        minutes: {
            meeting_venue,
            preliminaries,
            participants,
            reading,
            topics,
            remarks,
            authors,
            reviewers,
            approvers,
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
                        <View style={styles.section}>
                            <Text style={styles.h2}>I. Preliminaries</Text>
                            <View style={styles.p}>
                                <Text>{preliminaries || 'N/A'}</Text>
                                {/* {htmlParser(preliminaries)} */}
                            </View>
                        </View>
                        <View style={styles.section}>
                            <View style={styles.tr}>
                                <Text style={styles.th}>Region</Text>
                                <Text style={styles.th}>Name</Text>
                                <Text style={styles.th}>Position</Text>
                            </View>
                            <View style={styles.tr}>
                                <View style={styles.td}>
                                    {participants.map((e, i, arr) => <Text style={styles.tp}>{
                                        // (typeof arr[i - 1] !== 'undefined' && arr[i].region_name === arr[i - 1].region_name) ? '' : (arr[i].region_name || '')
                                        (arr[i].region_name || '')
                                    }</Text>)}
                                </View>
                                <View style={styles.td}>
                                    {participants.map(e => <Text style={styles.tp}>{e.name || ''}</Text>)}
                                </View>
                                <View style={styles.td}>
                                    {participants.map(e => <Text style={styles.tp}>{e.position_name || ''}</Text>)}
                                </View>
                            </View>
                        </View>

                        <View style={styles.section}>
                            <Text style={styles.h2}>Reading of the Minutes of the {meeting_name}</Text>
                            <View style={styles.p}>
                                <Text>{reading || 'N/A'}</Text>
                                {/* {htmlParser(reading)} */}
                            </View>
                        </View>

                        <View style={styles.section}>
                            <Text style={styles.h2}>Part II. Business Arising</Text>
                            {
                                !topics || topics.length < 1
                                    ? <Text style={styles.p}>N/A</Text>
                                    : <>
                                        <View style={styles.tr}>
                                            <Text style={styles.thc}>Subject Matter</Text>
                                            <Text style={styles.thc}>Summary of Discussion</Text>
                                            <Text style={styles.thc}>Agreement / Resolution</Text>
                                        </View>
                                        {
                                            topics.map(t => {
                                                return (
                                                    <View style={styles.tr}>
                                                        <View style={styles.tdBorderLess}>
                                                            <Text style={styles.tpb}>{t.subject_matter || ''}</Text>
                                                        </View>
                                                        <View style={styles.tdBorderLess}>
                                                            <Text style={styles.tp}>{t.summary || ''}</Text>
                                                        </View>
                                                        <View style={styles.tdBorderLess}>
                                                            <Text style={styles.tp}>{t.resolution || ''}</Text>
                                                        </View>
                                                    </View>
                                                );
                                            })
                                        }
                                    </>
                            }
                        </View>

                        <View style={styles.section}>
                            <Text style={styles.h2}>Remarks</Text>
                            <View style={styles.p}>
                                <Text>{remarks || 'N/A'}</Text>
                                {/* {htmlParser(remarks)} */}
                            </View>
                        </View>

                        <View style={styles.section}>
                            <Text style={styles.p}>The following members of the secretariat prepared and submitted this Minutes for review, on {dayjs(schedule_date).format('DD MMMM YYYY')}.</Text>
                        </View>
                        <View style={styles.sectionH}>
                            {
                                (authors && authors.length > 0)
                                && authors.map(u =>
                                    <View style={styles.moderator}>
                                        <Text style={styles.b}>{u.name}</Text>
                                        <Text style={styles.p}>{u.position_name}</Text>
                                        <Text style={styles.p}>Member, Secretariat</Text>
                                    </View>
                                )
                            }
                        </View>

                        <View style={styles.section}>
                            <Text style={styles.b}>Reviewed by:</Text>
                        </View>
                        <View style={styles.sectionH}>
                            {
                                (reviewers && reviewers.length > 0)
                                && reviewers.map(u =>
                                    <View style={styles.moderator}>
                                        <Text style={styles.b}>{u.name}</Text>
                                        <Text style={styles.p}>{u.position_name}</Text>
                                        <Text style={styles.p}>Head, Secretariat</Text>
                                    </View>
                                )
                            }
                        </View>

                        <View style={styles.section}>
                            <Text style={styles.b}>Approved by:</Text>
                        </View>
                        <View style={styles.sectionH}>
                            {
                                (approvers && approvers.length > 0)
                                && approvers.map(u =>
                                    <View style={styles.moderator}>
                                        <Text style={styles.b}>{u.name}</Text>
                                        <Text style={styles.p}>{u.position_name}</Text>
                                    </View>
                                )
                            }
                        </View>
                    </View>
                </View>
            </Page>
        </Document>
    );

};

export default MinutesDocument;