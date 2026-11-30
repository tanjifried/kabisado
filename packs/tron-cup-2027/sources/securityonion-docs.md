# Security Onion 2.4 documentation

- Source: https://docs.securityonion.net/en/2.4/alerts.html
- Source: https://docs.securityonion.net/en/2.4/hunt.html
- Source: https://docs.securityonion.net/en/2.4/logs.html
- Source: https://docs.securityonion.net/en/2.4/zeek.html
- Source: https://docs.securityonion.net/en/2.4/suricata.html
- Source: https://docs.securityonion.net/en/2.4/pcap.html
- Accessed: 2026-11-30
- Licence or terms: CC BY 4.0 (stated on https://docs.securityonion.net/en/2.4/about.html, License section)


## Alerts / Overview

Alerts — Security Onion Documentation 2.4 documentation

-

- Security Onion Console (SOC)

- Alerts

-
 View page source

Alerts

Security Onion Console (SOC) includes an Alerts interface which gives you an overview of the alerts that Security Onion is generating. You can then quickly drill down into details, pivot to Hunt or the PCAP interface, and escalate alerts to Cases.

## Alerts / Options

At the top of the page, there is an Options menu that allows you to set several different options for the Alerts page.

## Alerts / Toggles

The first toggle is labeled Enable advanced interface features. If you enable this option, then the interface will show more advanced features similar to Dashboards and Hunt. This includes an extra toggle labeled Automatically apply filters, groupings, and date ranges.

Enabling the Acknowledged toggle will only show alerts that have previously been acknowledged by an analyst.

Enabling the Escalated toggle will only show alerts that have previously been escalated by an analyst to Cases.

Finally, the Show Details Panel toggle controls the Details panel on the right side. For more information, see the Details Panel section below.

## Alerts / Automatic Refresh Interval

Another option is the Automatic Refresh Interval setting. When enabled, the Alerts page will automatically refresh at the time interval you select.

## Alerts / Time Zone

Alerts will try to detect your local time zone via your browser. You can manually specify your time zone if necessary.

## Alerts / Query Bar

The query bar defaults to Group By Name, Module which groups the alerts by rule.name and event.module. You can click the dropdown box to select other queries which will group by other fields.

On the right side of the query bar is a hunt button that will start a new hunt based on the current query.

If you would like to save your own personal queries, you can bookmark them in your browser. If you would like to customize the default queries for all users, please see the SOC Customization section.

## Alerts / Time Picker

By default, Alerts searches the last 24 hours. If you want to search a different time frame, you can change it in the upper-right corner of the screen.

## Alerts / Details Panel

The details panel on the right side shows details for the currently selected alert. This includes an AI summary (if available) and options for tuning the rule that generated the alert. This functionality is part of Detections so you can read more in that section. This panel can be disabled under the Options dropdown (see above).

## Alerts / Data Table

The remainder of the page is a data table that starts in the grouped view and can be switched to the detailed view. Both views have some functionality in common:

-
Clicking the table headers allows you to sort ascending or descending.

-
Starting from the left side of each row, there is an arrow which will expand the row to show more details.

-
To the right of that arrow is a bell icon that acknowledges the alert. That alert can then be seen by selecting the Acknowledged toggle at the top of the page. In the Acknowledged view, clicking the bell icon removes the acknowledgement.

-
To the right of that is a blue exclamation icon that escalates the alert to Cases and allows you to create a new case or add to an existing case. If you need to find that original escalated alert in the Alerts page, you can enable the Escalated toggle (which will automatically enable the Acknowledged toggle as well).

-
To the right of that is an information icon that populates the Details Panel on the right with information about the alert.

-
Security Onion Pro users will find one more button. The last is a computer chip icon that investigates the alert with Onion AI.

-
Clicking a value in the table brings up a context menu of actions for that value. This allows you to refine your existing search, start a new search, or even pivot to external sites like Google and VirusTotal.

-
You can adjust the Rows per page setting in the bottom right and use the left and right arrow icons to page through the table.

Note

If you are in the grouped view and looking at an alert that has multiple instances (the Count column is greater than 1) and you then click the arrow to expand the alert, it will show you the details for the most recent instance of that alert. If you need to see details for the other instances of the alert, then you will need to switch from the grouped view to the detailed view.

## Alerts / Guided Analysis

When you click the arrow to expand the alert, it starts on the ALERT DETAILS tab but you can switch to the GUIDED ANALYSIS tab which leverages Playbooks to show you plays associated with the alert. These plays include questions which help guide your investigation. You can expand all questions at once using the maximize button on the right side of the GUIDED ANALYSIS tab.

Each question has an associated query and the results of that query will be displayed to help you answer the question. A maximum of 5 query results will be displayed but if you want to see more, then you can click the crosshairs icon to open the query in Hunt. This also allows you to tweak the query if necessary. If you don’t get any results, you could try changing the date range or other query parameters. In some cases, the query may be looking for data that you don’t currently collect. For example, the query may be looking for endpoint data and so you may need to deploy the Elastic Agent to start collecting this information.

Note


For more information about Playbooks, please see the Detections section.

Warning

Guided Analysis is a new experimental feature. Some of these playbooks were generated by AI and it’s possible that they may not be 100% accurate. Please let us know if you see any issues.

## Alerts / Grouped View

By default, alerts are grouped by whatever criteria is selected in the query bar. Clicking a field value and then selecting the Drilldown option allows you to drill down into that value which switches to the detailed view. You can also click the value in the Count column to perform a quick drilldown. Note that this quick drilldown feature is only enabled for certain queries.

If you’d like to remove a particular field from the grouped view, you can click the trash icon at the top of the table to the right of the field name.

## Alerts / Detailed View

If you click a value in the grouped view and then select the Drilldown option, the display will switch to the detailed view. This shows all search results and allows you to then drill into individual search results as necessary. Clicking the table headers allows you to sort ascending or descending. Starting from the left side of each row, there is an arrow which will expand the result to show all of its fields. To the right of that arrow is the Timestamp field. Next, a few standard fields are shown: rule.name, event.severity_label, source.ip, source.port, destination.ip, and destination.port. Depending on what kind of data you’re looking at, there may be some additional data-specific fields as well.

When you click the arrow to expand a row in the Events table, it will show all of the individual fields from that event. Field names are shown on the left and field values on the right. When looking at the field names, there are two icons to the left. The Groupby icon, the left most icon, will add a new groupby table for that field. The Toggle Column icon, to the right of the Groupby icon, will toggle that column in the Events table, and the icon will be a blue color if the column is visible. You can click on values on the right to bring up the context menu to refine your search or pivot to other pages.

## Alerts / Context Menu

Clicking a value in the page brings up a context menu that allows you to refine your existing search, start a new search, or even pivot to external sites like Google and VirusTotal.

## Alerts / Include

Clicking the Include option will add the selected field:value pair to your existing search with an AND. This will only show search results that include that value in that field.

## Alerts / Exclude

Clicking the Exclude option will add the selected field:value pair to your existing search with an AND NOT. This will only show search results that do not include that value in that field.

## Alerts / Only

Clicking the Only option will start a new search for the selected value in any field. It will remove any existing filters but retain any existing groupby terms.

## Alerts / Drilldown

Clicking the Drilldown option will drill down into a group of alerts to show each individual alert.

## Alerts / Tune Detection

Clicking the Tune Detection option will take you to Detections and allow you disable or modify the detection that fired the alert.

## Alerts / Group By

Clicking the Group By option will update the existing query and aggregate the results based on the selected field.

## Alerts / New Group By

Clicking the New Group By option will create a new data table for the selected field.

## Alerts / Numeric Ops

If the value you clicked is numeric, then the Numeric Ops sub-menu allows you to choose operations like less than, less than or equal, greater than, greater than or equal, or Between. Choosing the Between option displays a window so that you can specify a range of values.

## Alerts / Clipboard

The Clipboard sub-menu has several options that allow you to copy selected data to your clipboard in different ways.

## Alerts / Actions

The Actions sub-menu has several different options. Please note that some of these actions will only display on the Actions menu if you click on a specific log type.

-
Clicking the Hunt option will start a new search for the selected value and will give you a good overview of what types of data are available for that indicator.

-
Clicking the Add to Case option will add an observable to a new or existing case.

-
Clicking the Correlate option will find related logs based on Community ID, uid, fuid, etc.

-
Clicking the PCAP option will pivot to the PCAP interface to retrieve full packet capture for the selected stream. This option will only appear if you click on a log that contains source IP, source port, destination IP, destination port, etc.

-
Clicking the Google option will search Google for the selected value.

-
Clicking the VirusTotal option will search VirusTotal for the selected value.

-
Clicking the Process Info option will show all logs that include this process’s entity_id in the process.entity_id field. This option will only appear if you click on a log that contains the process.entity_id field.

-
Clicking the Process and Child Info option will show all logs that include this process’s entity_id in either the process.entity_id or process.parent.entity_id fields. Depending on the process, this may show the same logs as the Process Info option or it may show more. This option will only appear if you click on a log that contains the process.entity_id field.

-
Clicking the Process All Info option will show all logs that include this process’s entity_id in any field. Depending on the process, this may show the same logs as the Process and Child Info option or it may show more. This option will only appear if you click on a log that contains the process.entity_id field.

-
Clicking the Process Ancestors option will show all parent processes for the selected process. This option will only appear if you click on a log that contains the process.Ext.ancestry field.

If you’d like to add your own custom actions, see the SOC Customization section.

## Hunt / Overview

Hunt — Security Onion Documentation 2.4 documentation

-

- Security Onion Console (SOC)

- Hunt

-
 View page source

Hunt

Security Onion Console (SOC) includes a Hunt interface which is similar to our Dashboards interface but is tuned more for threat hunting.

The main difference between Hunt and Dashboards is that Hunt’s default queries are more focused than the overview queries in Dashboards. A second difference is that most of the default Dashboards queries display a separate table for each aggregated field, whereas many of the default queries in Hunt aggregate multiple fields in a single table which can be beneficial when hunting for more obscure activity.

Other than these two differences, Hunt and Dashboards are very similar, so for more information please see the Dashboards section.

## Logs / Overview

Logs — Security Onion Documentation 2.4 documentation

-

- Logs

-
 View page source

Logs

Once logs are generated by network sniffing processes or endpoints, where do they go? How are they parsed? How are they stored? That’s what we’ll discuss in this section.

- Ingest

- Import

- Eval

- Standalone

- Fleet Standalone

- Manager (separate search nodes)

- Manager Search

- Heavy

- Search

- Sensor

- Logstash

- Configuration

- Parsing

- Forwarding Events to an External Destination

- Original Event Forwarding

- Modified Event Forwarding

- Queue

- Diagnostic Logging

- Errors

- More Information

- Redis

- Queue

- Tuning

- Diagnostic Logging

- More Information

- Elasticsearch

- Storage

- Schema

- Querying

- Authentication

- Indexing

- Configuration

- Parsing

- Cluster

- Elasticsearch Node Roles

- Templates

- Community ID

- field expansion matches too many fields

- Shards

- Heap Size

- Field limit

- Re-indexing

- Clearing

- GeoIP

- Health

- Status Pending

- Index Management

- Diagnostic Logging

- More Information

- ElastAlert 2

- Sigma Rules

- Custom Rules

- Diagnostic Logging

- Configuration

- More Information

- Data Fields

- ECS

- Fields

- Template files

- Alert Data Fields

- Elastalert Fields

- Zeek Fields

- Community ID

- More Information

- SOC Logs

- SOC Auth Logs

## Zeek / Overview

Zeek — Security Onion Documentation 2.4 documentation

-

- Network Visibility

- Zeek

-
 View page source

Zeek

Security Onion includes Zeek for network protocol analysis and metadata. From https://www.zeek.org/:

Zeek is a powerful network analysis framework that is much different from the typical IDS you may know. (Zeek is the new name for the long-established Bro system. Note that parts of the system retain the “Bro” name, and it also often appears in the documentation and distributions.)

Zeek logs are sent to Elasticsearch for parsing and storage and can then be found in Dashboards, Hunt, and Kibana. Here’s an example of Zeek logs in Hunt:

## Zeek / Community ID

Security Onion enables Zeek’s built-in support for Community ID.

## Zeek / Packet Loss and Capture Loss

Zeek reports both packet loss and capture loss and you can find graphs of these in InfluxDB. If Zeek reports packet loss, then you most likely need to adjust the number of Zeek workers as shown below or filter out traffic using BPF. If Zeek is reporting capture loss but no packet loss, this usually means that the capture loss is happening upstream in the TAP or SPAN port itself.

## Zeek / Configuration

You can configure Zeek by going to Administration –> Configuration –> zeek.

Zeek logs are consumed by the Elastic Agent (managed by Elastic Fleet) so if you want to configure which Zeek logs are excluded, you can go to Administration –> Configuration –> elasticfleet –> logging –> zeek –> excluded.

## Zeek / HOME_NET

The HOME_NET variable defines the networks that are considered home networks (those networks that you are monitoring and defending). The default value is RFC1918 private address space (10.0.0.0/8, 192.168.0.0/16, and 172.16.0.0/12). You can modify this default value by going to Administration –> Configuration –> zeek –> config –> networks –> HOME_NET.

## Zeek / Performance

Zeek uses AF-PACKET so that you can spin up multiple Zeek workers to handle more traffic.

If you have multiple physical CPUs, you’ll most likely want to pin sniffing processes to a CPU in the same Non-Uniform Memory Access (NUMA) domain that your sniffing NIC is bound to. Accessing a CPU in the same NUMA domain is faster than across a NUMA domain.

Note

For more information about determining NUMA domains using lscpu and lstopo, please see https://github.com/brokenscripts/cpu_pinning.

You can modify Zeek worker count by going to Administration –> Configuration –> zeek –> config –> node –> workers.

## Zeek / Disabling

Zeek can be disabled by going to Administration –> Configuration –> zeek –> enabled.

## Zeek / Syslog

To forward Zeek logs to an external syslog collector, please see the Syslog Output section.

## Zeek / Logs

Zeek logs are stored in /nsm/zeek/logs. They are collected by Elastic Agent, parsed by and stored in Elasticsearch, and viewable in Dashboards, Hunt, and Kibana.

We configure Zeek to output logs in JSON format. If you need to parse those JSON logs from the command line, you can use jq.

Zeek monitors your network traffic and logs protocol metadata. Here are just a few examples.

## Zeek / conn.log

-
TCP/UDP/ICMP connections

-
For ICMP connections, ICMP type is logged as source port and ICMP code as destination port

-
For more information, see:

https://docs.zeek.org/en/latest/scripts/base/protocols/conn/main.zeek.html#type-Conn::Info

## Zeek / dns.log

-
DNS activity

-
For more information, see:

https://docs.zeek.org/en/latest/scripts/base/protocols/dns/main.zeek.html#type-DNS::Info

## Zeek / http.log

-
HTTP requests and replies

-
For more information, see:

https://docs.zeek.org/en/latest/scripts/base/protocols/http/main.zeek.html#type-HTTP::Info

## Zeek / ssl.log

-
SSL/TLS handshake info

-
For more information, see:

https://docs.zeek.org/en/latest/scripts/base/protocols/ssl/main.zeek.html#type-SSL::Info

## Zeek / notice.log

-
Zeek notices

-
For more information, see:

https://docs.zeek.org/en/latest/scripts/base/frameworks/notice/main.zeek.html#type-Notice::Info

## Zeek / Other Zeek logs

Zeek also provides other logs by default and you can read more about them at https://docs.zeek.org/en/latest/script-reference/log-files.html.

In addition to Zeek’s default logs, we also include protocol analyzers for STUN, TDS, and Wireguard traffic. We also include support for ICS/SCADA protocols such as BACnet, BSAP, CIP, COTP, DNP3, ECAT, ENIP, Modbus, OPC UA, Profinet, and S7. All of these analyzers are enabled by default and you can find corresponding dashboards for each of them in Dashboards.

We also include MITRE BZAR scripts and you can read more about them at https://github.com/mitre-attack/bzar. Please note that the MITRE BZAR scripts are disabled by default. If you would like to enable them, you can do so via Administration –> Configuration –> zeek. Once enabled, you can then check for BZAR detections by going to Dashboards and selecting the Zeek Notice dashboard.

As you can see, Zeek log data can provide a wealth of information to the analyst, all easily accessible through Dashboards, Hunt, or Kibana.

## Zeek / File Extraction

By default, Zeek will extract files from network traffic and Strelka will then analyze those extracted files.

## Zeek / VLAN Tags

If your network traffic has VLAN tags, then Zeek will log them in conn.log. Dashboards includes a VLAN dashboard which shows this data.

## Zeek / Intel

You can add your own intel to /opt/so/saltstack/local/salt/zeek/policy/intel/intel.dat on the manager and it will automatically replicate to all sensor nodes. If the /opt/so/saltstack/local/salt/zeek/policy/intel/ directory is empty, you can copy the default files (both intel.dat and __load__.zeek) from /opt/so/saltstack/default/salt/zeek/policy/intel/ as follows:

sudo cp /opt/so/saltstack/default/salt/zeek/policy/intel/* /opt/so/saltstack/local/salt/zeek/policy/intel/

Please note that Zeek is very strict about the format of intel.dat. When editing this file, please follow these guidelines:

-
no leading spaces or lines

-
separate fields with a single literal tab character

-
no trailing spaces or lines

The default intel.dat file follows these guidelines so you can reference it as an example of the proper format.

When finished editing intel.dat, run sudo salt $SENSORNAME_$ROLE state.highstate to sync /opt/so/saltstack/local/salt/zeek/policy/intel/ to /opt/so/conf/zeek/policy/intel/. If you have a distributed deployment with separate sensor nodes, it may take up to 15 minutes for intel to sync to the sensor nodes.

If you experience an error, or do not notice /nsm/zeek/logs/current/intel.log being generated, try having a look in /nsm/zeek/logs/current/reporter.log for clues. You may also want to restart Zeek after making changes by running sudo so-zeek-restart.

For more information, please see https://docs.zeek.org/en/latest/frameworks/intel.html.

## Zeek / Diagnostic Logging

Zeek diagnostic logs can be found in /nsm/zeek/logs/. Look for files like reporter.log, stats.log, stderr.log, and stdout.log. Depending on what you’re looking for, you may also need to look at the Docker logs for the container:

sudo docker logs so-zeek

## Zeek / More Information

Note

For more information about Zeek, please see https://www.zeek.org/.

## Suricata / Overview

Suricata — Security Onion Documentation 2.4 documentation

-

- Network Visibility

- Suricata

-
 View page source

Suricata

From https://suricata.io:

Suricata is a free and open source, mature, fast and robust network threat detection engine. Suricata inspects the network traffic using
a powerful and extensive rules and signature language, and has powerful Lua scripting support for detection of complex threats.

Suricata NIDS alerts can be found in Alerts, Dashboards, Hunt, and Kibana.

Here’s an example of Suricata NIDS alerts in Alerts:

If enabled, Suricata metadata (protocol logs) can be found in Dashboards, Hunt, and Kibana.

## Suricata / Community ID

Security Onion enables Suricata’s built-in support for Community ID.

## Suricata / VLAN Tags

If your network traffic has VLAN tags, then Suricata will log them. Dashboards has a VLAN dashboard which will show this data.

If your network traffic has mixed VLAN tags (VLAN tags in one direction but not the other), then you may need to do the following:

-
Navigate to Administration –> Configuration.

-
At the top of the page, click the Options menu and then enable the Show advanced settings option.

-
Navigate to suricata > config > vlan > use-for-tracking and set it to false.

## Suricata / Configuration

You can configure Suricata by going to Administration –> Configuration –> suricata.

If you would like to configure NIDS rules, take a look at the Detections interface.

## Suricata / HOME_NET

The HOME_NET variable defines the networks that are considered home networks (those networks that you are monitoring and defending). The default value is RFC1918 private address space (10.0.0.0/8, 192.168.0.0/16, and 172.16.0.0/12). You can modify this default value by going to Administration –> Configuration –> suricata –> config –> vars –> address-groups –> HOME_NET.

## Suricata / EXTERNAL_NET

By default, EXTERNAL_NET is set to any (which includes HOME_NET) to detect lateral movement inside your environment. You can modify this default value by going to Administration –> Configuration –> suricata –> config –> vars –> address-groups –> EXTERNAL_NET.

## Suricata / Stats

For Suricata statistics, see Grid, InfluxDB, and /opt/so/log/suricata/stats.log.

## Suricata / Performance

If Grid shows that Suricata is experiencing packet loss, then you may need to do one or more of the following:

-
Tune the NIDS ruleset.

-
Apply a BPF.

-
Adjust max-pending-packets in Administration –> Configuration –> suricata –> config –> max-pending-packets.

-
Adjust AF-PACKET workers in Administration –> Configuration –> suricata –> config –> af-packet –> threads.

Note

For other tuning considerations, please see:

https://suricata.readthedocs.io/en/latest/performance/tuning-considerations.html

If you have multiple physical CPUs, you’ll most likely want to pin sniffing processes to a CPU in the same Non-Uniform Memory Access (NUMA) domain that your sniffing NIC is bound to. Accessing a CPU in the same NUMA domain is faster than across a NUMA domain.

Note

For more information about determining NUMA domains using lscpu and lstopo, please see:

https://github.com/brokenscripts/cpu_pinning

## Suricata / Metadata

By default, Security Onion uses Zeek to record protocol metadata. If you don’t need all of the protocol coverage that Zeek provides, then you can switch to Suricata metadata to save some CPU cycles. If you choose to do this, then here are some of the kinds of metadata you can expect to see in Dashboards or Hunt:

-
Connections

-
DHCP

-
DNS

-
Files

-
FTP

-
HTTP

-
SSL

If you later find that some of that metadata is unnecessary, you can enable the SO_FILTERS ruleset to filter out unnecessary metadata. Navigate to Administration –> Configuration –> soc –> config –> server –> modules –> suricataengine –> rulesetSources and enable the SO_FILTERS ruleset.

To change your grid’s metadata engine from Zeek to Suricata, go to Administration –> Configuration –> global –> mdengine and change the value from ZEEK to SURICATA:

## Suricata / File Extraction

If you choose Suricata for metadata, it will extract files from network traffic and Strelka will then analyze those extracted files. The SO_EXTRACTIONS ruleset controls which file types are extracted and is enabled by default when Suricata is the metadata engine. You can customize file extraction by modifying rules in this ruleset.

## Suricata / PCAP

For new installations in either Eval or Standalone mode, full packet capture is written to /nsm/suripcap/ by Suricata. For other deployments, full packet capture is written to disk by Stenographer but you can optionally switch this to Suricata.

## Suricata / Switching PCAP from Stenographer to Suricata

Warning

If you are considering switching your existing deployment from Stenographer to Suricata PCAP, then we recommend that you test this feature thoroughly in a test environment first.

To switch from Stenographer to Suricata for PCAP, go to Administration –> Configuration –> Global and select the pcapengine setting. That setting should default to STENO but you can change it to either TRANSITION or SURICATA. If you don’t need your old Stenographer PCAP at all, then you can immediately set pcapengine to SURICATA and manually delete the contents of the Stenographer PCAP and index directories. However, most folks will probably want to use the TRANSITION option as it will keep Stenographer running but not capturing traffic so that you can retrieve older Stenographer PCAP as well as new Suricata PCAP. Stenographer will then start purging its old PCAP as Suricata uses more space. Once your old Stenographer PCAP has fully aged off, you can change the pcapengine setting to SURICATA to fully disable Stenographer.

## Suricata / Differences between Suricata and Stenographer for PCAP

-
Stenographer indexes PCAP which allows instant retrieval of PCAP sessions from disk. When a Suricata PCAP is requested, a process searches the PCAP files and retrieves the appropriate packets for the flow.

-
Since Stenographer indexes PCAP, it stores the PCAP in a special format. Suricata writes standard PCAP files which can be copied off to another system and then opened with any standard libpcap tool.

-
Suricata can optionally compress PCAP using lz4 compression.

-
Suricata supports conditional PCAP if you only want to write PCAP when certain conditions are met.

-
Suricata has the ability to stop capturing PCAP once a flow reaches a specific stream depth. Security Onion sets this stream depth to 1MB by default. This means that once the PCAP flow reaches 1MB, Suricata will stop recording packets for that flow.

## Suricata / Conditional PCAP

If you switch to Suricata PCAP, it will write all network traffic to PCAP by default. If you would like to limit Suricata to only writing PCAP when certain conditions are met, you can go to Administration –> Configuration –> Suricata -> pcap -> conditional and change it to to either alerts or tag:

-
all: Capture all packets seen by Suricata (default).

-
alerts: Capture only packets associated with a NIDS alert.

-
tag: Capture packets based on a rule that is tagged.

## Suricata / PCAP Configuration Options

Here are some other PCAP configuration options that can be found at Administration –> Configuration –> Suricata -> pcap. Some settings are considered advanced settings so you will only see them if you enable the Show advanced settings option.

-
compression: Set to none to disable compression. Set to lz4 to enable lz4 compression but note that this requires more CPU cycles.

-
lz4-level: lz4 compression level of PCAP files. Set to 0 for no compression. Set to 16 for maximum compression.

-
maxsize: Maximum size in GB for total disk usage of all PCAP files written by Suricata. If you originally installed version 2.4.60 or newer, then this value should have been set based on a percentage of your disk space. If you originally installed a version older than 2.4.60, then this value should have been set to 25 by default. You may need to adjust this value based on your disk space and desired pcap retention.

-
filesize: Maximum file size for individual PCAP files written by Suricata. Increasing this number could improve write performance at the expense of pcap retrieval time.

-
use-stream-depth: Set to no to ignore the stream depth and capture the entire flow. Set to yes to truncate the flow based on the stream depth.

## Suricata / Diagnostic Logging

If you need to troubleshoot Suricata, check /opt/so/log/suricata/suricata.log. Depending on what you’re looking for, you may also need to look at the Docker logs for the container:

sudo docker logs so-suricata

## Suricata / Testing

The first and easiest way to test Suricata is to access http://testmynids.org/uid/index.html from a machine that is being monitored by your Security Onion deployment. You can do so via the command line using curl:

curl testmynids.org/uid/index.html

If everything is working correctly, you should see a corresponding alert (GPL ATTACK_RESPONSE id check returned root) in Alerts. You should also be able to find the alert in Dashboards or Hunt.

If you do not see this alert, try checking to see if the rule is enabled by going to Detections and searching for the SID of the rule which is 2100498. One way to search for this rule is to specify it in the URL as follows:

/detections?q=2100498

Another way to test Suricata is with a utility called tmNIDS. You can run the tool in interactive mode like this:

curl -sSL https://raw.githubusercontent.com/0xtf/testmynids.org/master/tmNIDS -o /tmp/tmNIDS && chmod +x /tmp/tmNIDS && /tmp/tmNIDS

Finally, you can also test Suricata alerting by replaying some test pcap files via so-test.

## Suricata / Troubleshooting Alerts

If you’re not seeing the Suricata alerts that you expect to see, here are some things that you can check:

-
If you have metadata enabled, check to see if you have metadata for the connections. Depending on your configuration, this could be Suricata metadata or Zeek metadata. Go to Dashboards, click the dropdown menu, select the Connections seen by Zeek or Suricata dashboard, and see if the connections you expect to see in your network traffic are listed there.

-
If you have metadata enabled but aren’t seeing any metadata, then something may be preventing the process from seeing the traffic. Check to see if you have any BPF configuration that may cause the process to ignore the traffic. If you’re sniffing traffic from the network, verify that the traffic is reaching the NIC using tcpdump. If importing a pcap file, verify that file contains the traffic you expect and that the Suricata process can read the file and any parent directories.

-
Check to see if you have mixed VLAN tags (VLAN tags in one direction but not the other). If so, see the VLAN Tags section above to configure Suricata appropriately.

-
Check your HOME_NET configuration to make sure it includes the networks that you’re watching traffic for.

-
Check to see if you have a full NIDS ruleset with rules that should specifically alert on the traffic and that those rules are enabled.

-
Check to see if you have any threshold or suppression configuration that might be preventing alerts.

-
Check the Suricata log for additional clues.

-
Check the Elastic Agent, Logstash, and Elasticsearch logs for any pipeline issues that may be preventing the alerts from being written to Elasticsearch.

-
Try installing a simple import node (perhaps in a VM) following the steps in the First Time Users section and see if you get alerts there. If so, compare the working system to the non-working system and determine where the differences are.

## Suricata / Testing Rules

To test a new rule, use the following utility on a node that runs Suricata (ie Sensor or Import).

sudo so-suricata-testrule <Filename> /path/to/pcap/test.pcap

The file should contain the new rule that you would like to test. The pcap should contain network data that will trigger the rule.

## Suricata / Variables

To add or modify Suricata Variables, navigate to suricata > config > vars > address-groups or port-groups.

You can assign a list of hosts, networks, or other customizations to a Suricata variable. The variable can then be re-used within Suricata rules and/or Overrides. This allows for a single adjustment to the variable that will affect all rules referencing it.

### Address Groups

Address groups define IP addresses or network ranges. Suricata comes with a number of common address groups already defined.

#### Address Group Syntax

Values can be specified using the following formats (single or multi-line):

-
Single IP: 192.168.1.100

-
CIDR notation: 192.168.1.0/24

-
IP range: 192.168.1.1-192.168.1.50

-
Multiple values: 192.168.1.0/24,10.0.0.0/8

-
Negation: !192.168.1.100 or !$OTHER_VAR

-
Variable reference: $HOME_NET

### Port Groups

Port groups define TCP/UDP ports for specific services. Suricata comes with a number of common port groups already defined.

#### Port Group Syntax

Values can be specified using the following formats (single or multi-line):

-
Single port: 80

-
Port range: 1024:65535

-
Multiple ports: 80,443,8080

-
Negation: !80

-
Any port: any

### Custom Variables

Create custom variables by selecting an existing Address Group or Port Group and clicking “Duplicate”. Enter a name using uppercase naming convention, then click “Create Setting”.

Note: The new variable is not saved until you modify its value and click the green “Save Changes” checkmark.

## Suricata / Disabling

If you need to disable Suricata, you can do so via Administration –> Configuration –> suricata –> enabled.

## Suricata / More Information

Note

For more information about Suricata, please see https://suricata.io.

## PCAP / Overview

PCAP — Security Onion Documentation 2.4 documentation

-

- Security Onion Console (SOC)

- PCAP

-
 View page source

PCAP

Security Onion Console (SOC) includes a PCAP interface which allows you to access your full packet capture that was written to disk by Stenographer or Suricata.

You can access PCAP in two different ways. The first and most common option is to pivot to PCAP from a particular event in Alerts, Dashboards, or Hunt by choosing the PCAP action on the action menu.

The second and less common option is to go directly to the PCAP interface, click the blue + button, and then put in your search criteria to search for a particular stream.

Regardless of which of these two options you choose, Security Onion should then locate the stream and render a high level overview of the packets.

If there are many packets in the stream, you can use the LOAD MORE button, Rows per page setting, and arrows to navigate through the list of packets.

You can drill into individual rows to see the actual payload data. There are buttons at the top of the table that control what data is displayed in the individual rows. If you disable the Show all packet data and HEX buttons, then you get an ASCII transcript.

You can select text with your mouse and then use the context menu to send that selected text to CyberChef, Google, or other destinations defined in the actions list.

There are two buttons on the right side of the table header. The first will send all visible packet data to CyberChef. Please note that this only sends packet data that is currently being displayed, so if you are looking at a large stream you may need to use the LOAD MORE button to display all packets in the stream. The second button on the far right allows you to download the full pcap file. You can then open the pcap file using NetworkMiner, Wireshark, or any other standard libpcap tool. You should typically avoid doing pcap analysis on your normal desktop environment, so you may want to consider opening the pcap file in a Security Onion Desktop instance.

Once you’ve viewed one or more PCAPs, you will see them listed on the main PCAP page.

When you are done with a PCAP, you may want to delete it using the X button on the far right. This deletes the cached PCAP file saved at /nsm/soc/jobs/.

## PCAP / Troubleshooting

If you have trouble retrieving PCAP, here are some things to check:

-
Verify that full packet capture is enabled via either Stenographer or Suricata.

-
Check to see if you have any BPF configuration that may cause Stenographer or Suricata to ignore the traffic.

-
Check Grid and verify that all services are running properly.

-
Check InfluxDB and verify that PCAP Retention is long enough to include the stream you’re looking for.

-
Make sure that there is plenty of free space on /nsm to carve the stream and write the output to disk.
