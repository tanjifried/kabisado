# Wireshark Display Filter Reference

- Source: https://www.wireshark.org/docs/dfref/h/http.html
- Source: https://www.wireshark.org/docs/dfref/d/dns.html
- Source: https://www.wireshark.org/docs/dfref/t/tcp.html
- Source: https://www.wireshark.org/docs/dfref/i/ip.html
- Source: https://www.wireshark.org/docs/dfref/u/udp.html
- Source: https://www.wireshark.org/docs/dfref/a/arp.html
- Source: https://www.wireshark.org/docs/dfref/i/icmp.html
- Accessed: 2026-11-30
- Licence or terms: GNU General Public License, version 2 (Wireshark documentation)


## http / Overview

Wireshark • Go Deep | Display Filter Reference: Hypertext Transfer Protocol

## http / Display Filter Reference: Hypertext Transfer Protocol

Protocol field name: http

Versions: 1.0.0 to 4.6.10

Back to Display Filter Reference

 Field name
 Description
 Type
 Versions

http.acceptAcceptCharacter string1.0.0 to 4.6.10

http.accept_encodingAccept EncodingCharacter string1.0.0 to 4.6.10

http.accept_languageAccept-LanguageCharacter string1.0.0 to 4.6.10

http.authbasicCredentialsCharacter string1.0.0 to 4.6.10

http.authcitrixCitrix AG AuthBoolean2.0.0 to 4.6.10

http.authcitrix.domainCitrix AG DomainCharacter string2.0.0 to 4.6.10

http.authcitrix.passwordCitrix AG PasswordCharacter string2.0.0 to 4.6.10

http.authcitrix.sessionCitrix AG Session IDCharacter string2.0.0 to 4.6.10

http.authcitrix.userCitrix AG UsernameCharacter string2.0.0 to 4.6.10

http.authorizationAuthorizationCharacter string1.0.0 to 4.6.10

http.bad_header_nameIllegal characters found in header nameLabel3.0.0 to 4.6.10

http.body.fragmentHTTP Chunked Body fragmentFrame number4.2.0 to 4.6.10

http.body.fragment.countHTTP Chunked Body fragment countUnsigned integer (32 bits)4.2.0 to 4.6.10

http.body.fragment.errorHTTP Chunked Body defragment errorFrame number4.2.0 to 4.6.10

http.body.fragment.multiple_tailsHTTP Chunked Body has multiple tail fragmentsBoolean4.2.0 to 4.6.10

http.body.fragment.overlapHTTP Chunked Body fragment overlapBoolean4.2.0 to 4.6.10

http.body.fragment.overlap.conflictsHTTP Chunked Body fragment overlapping with conflicting dataBoolean4.2.0 to 4.6.10

http.body.fragment.too_long_fragmentHTTP Chunked Body fragment too longBoolean4.2.0 to 4.6.10

http.body.fragmentsReassembled HTTP Chunked Body fragmentsLabel4.2.0 to 4.6.10

http.body.reassembled.dataReassembled dataByte sequence4.2.0 to 4.6.10

http.body.reassembled.inReassembled inFrame number4.2.0 to 4.6.10

http.body.reassembled.lengthReassembled lengthUnsigned integer (32 bits)4.2.0 to 4.6.10

http.body.segmentHTTP Chunked Body segmentByte sequence4.2.0 to 4.6.10

http.cache_controlCache-ControlCharacter string1.0.0 to 4.6.10

http.chatFormatted textLabel1.12.0 to 4.2.14

http.chunk_boundaryChunk boundaryByte sequence2.0.0 to 4.6.10

http.chunk_dataChunk dataByte sequence3.6.7 to 4.6.10

http.chunk_sizeChunk sizeUnsigned integer (32 bits)2.0.0 to 4.6.10

http.chunkd_and_lengthExpert InfoLabel1.12.0 to 2.0.16

http.chunked_trailer_parttrailer-partCharacter string1.12.4 to 4.6.10

http.connectionConnectionCharacter string1.0.0 to 4.6.10

http.content_encodingContent-EncodingCharacter string1.0.0 to 4.6.10

http.content_lengthContent lengthUnsigned integer (64 bits)1.0.0 to 4.6.10

http.content_length_headerContent-LengthCharacter string1.0.5 to 4.6.10

http.content_rangeContent-RangeCharacter string4.2.0 to 4.6.10

http.content_typeContent-TypeCharacter string1.0.0 to 4.6.10

http.cookieCookieCharacter string1.0.0 to 4.6.10

http.cookie_pairCookie pairCharacter string1.12.0 to 4.6.10

http.dateDateCharacter string1.0.0 to 4.6.10

http.decompression_disabledDecompression disabledLabel3.6.0 to 4.6.10

http.decompression_failedDecompression failedLabel3.6.0 to 4.6.10

http.excess_dataExcess data after a body (not a new request/response), previous Content-Length bogus?Label4.2.0 to 4.6.10

http.file_dataFile DataByte sequence2.2.0 to 4.6.10

http.hostHostCharacter string1.0.0 to 4.6.10

http.http2_settingsHTTP2-SettingsCharacter string3.6.0 to 4.6.10

http.http2_settings_uriHTTP2 Settings URIByte sequence3.6.0 to 4.6.10

http.last_modifiedLast-ModifiedCharacter string1.0.0 to 4.6.10

http.leading_crlfLeading CRLF previous message in the stream may have extra CRLFLabel2.0.0 to 4.6.10

http.locationLocationCharacter string1.0.0 to 4.6.10

http.next_request_inNext request in frameFrame number1.10.0 to 4.2.14

http.next_response_inNext response in frameFrame number1.10.0 to 4.2.14

http.notificationNotificationBoolean1.0.0 to 4.6.10

http.path_segmentPath segmentCharacter string4.0.0 to 4.0.17

http.path_sub_segmentPath sub segmentCharacter string4.0.0 to 4.0.17

http.prev_request_inPrev request in frameFrame number1.10.0 to 4.2.14

http.prev_response_inPrev response in frameFrame number1.10.0 to 4.2.14

http.proxy_authenticateProxy-AuthenticateCharacter string1.0.0 to 4.6.10

http.proxy_authorizationProxy-AuthorizationCharacter string1.0.0 to 4.6.10

http.proxy_connect_hostProxy-Connect-HostnameCharacter string1.0.0 to 4.6.10

http.proxy_connect_portProxy-Connect-PortUnsigned integer (16 bits)1.0.0 to 4.6.10

http.rangeRangeCharacter string4.2.0 to 4.6.10

http.refererRefererCharacter string1.0.0 to 4.6.10

http.requestRequestBoolean1.0.0 to 4.6.10

http.request.full_uriFull request URICharacter string1.6.0 to 4.6.10

http.request.lineRequest lineCharacter string1.12.0 to 4.6.10

http.request.methodRequest MethodCharacter string1.0.0 to 4.6.10

http.request.uriRequest URICharacter string1.0.0 to 4.6.10

http.request.uri.pathRequest URI PathCharacter string2.2.0 to 4.6.10

http.request.uri.path.segmentRequest URI Path SegmentCharacter string4.2.0 to 4.6.10

http.request.uri.queryRequest URI QueryCharacter string2.2.0 to 4.6.10

http.request.uri.query.parameterRequest URI Query ParameterCharacter string2.2.0 to 4.6.10

http.request.versionRequest VersionCharacter string1.0.0 to 4.6.10

http.request_inRequest in frameFrame number1.10.0 to 4.6.10

http.request_numberRequest numberUnsigned integer (32 bits)2.0.0 to 4.2.14

http.responseResponseBoolean1.0.0 to 4.6.10

http.response.codeStatus CodeUnsigned integer (24 bits)1.0.0 to 4.6.10

http.response.code.descStatus Code DescriptionCharacter string2.4.0 to 4.6.10

http.response.lineResponse lineCharacter string1.12.0 to 4.6.10

http.response.phraseResponse PhraseCharacter string1.6.0 to 4.6.10

http.response.versionResponse VersionCharacter string2.6.0 to 4.6.10

http.response_for.uriRequest URICharacter string2.6.7 to 4.2.14

http.response_inResponse in frameFrame number1.10.0 to 4.6.10

http.response_numberResponse numberUnsigned integer (32 bits)2.0.0 to 4.2.14

http.sec_websocket_acceptSec-WebSocket-AcceptCharacter string1.8.0 to 4.6.10

http.sec_websocket_extensionsSec-WebSocket-ExtensionsCharacter string1.8.0 to 4.6.10

http.sec_websocket_keySec-WebSocket-KeyCharacter string1.8.0 to 4.6.10

http.sec_websocket_protocolSec-WebSocket-ProtocolCharacter string1.8.0 to 4.6.10

http.sec_websocket_versionSec-WebSocket-VersionCharacter string1.8.0 to 4.6.10

http.serverServerCharacter string1.0.0 to 4.6.10

http.set_cookieSet-CookieCharacter string1.0.0 to 4.6.10

http.ssl_portUnencrypted HTTP protocol detected over encrypted port, could indicate a dangerous misconfiguration.Label2.0.0 to 2.6.20

http.subdissector_failedHTTP body subdissector failed, trying heuristic subdissectorLabel1.12.0 to 4.6.10

http.te_and_lengthThe Content-Length and Transfer-Encoding header must not be set togetherLabel2.2.0 to 4.6.10

http.te_unknownUnknown transfer coding name in Transfer-Encoding headerLabel2.2.0 to 4.6.10

http.timeTime since requestTime offset1.10.0 to 4.6.10

http.tls_portUnencrypted HTTP protocol detected over encrypted port, could indicate a dangerous misconfiguration.Label3.0.0 to 4.6.10

http.transfer_encodingTransfer-EncodingCharacter string1.0.0 to 4.6.10

http.tunnel_too_deepTunnels nested too deep, not dissecting the tunnelled dataLabel4.4.20, 4.6.10

http.unknown_headerUnknown headerCharacter string2.0.0 to 4.6.10

http.upgradeUpgradeCharacter string1.8.0 to 4.6.10

http.user_agentUser-AgentCharacter string1.0.0 to 4.6.10

http.www_authenticateWWW-AuthenticateCharacter string1.0.0 to 4.6.10

http.x_forwarded_forX-Forwarded-ForCharacter string1.0.0 to 4.6.10

Find out more about the new WCA certification

## dns / Overview

Wireshark • Go Deep | Display Filter Reference: Domain Name System

## dns / Display Filter Reference: Domain Name System

Protocol field name: dns

Versions: 1.0.0 to 4.6.10

Back to Display Filter Reference

 Field name
 Description
 Type
 Versions

dns.aAddressIPv4 address1.12.0 to 4.6.10

dns.a.ch.addrChaos AddressUnsigned integer (16 bits)4.2.0 to 4.6.10

dns.a.ch.domainChaos DomainCharacter string4.2.0 to 4.6.10

dns.a.class.undecodedUndecoded classLabel4.2.0 to 4.6.10

dns.a6.address_suffixAddress SuffixIPv6 address1.12.0 to 4.6.10

dns.a6.prefix_lenPrefix lenUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.a6.prefix_namePrefix nameCharacter string1.12.0 to 4.6.10

dns.aaaaAAAA AddressIPv6 address1.12.0 to 4.6.10

dns.afsdb.hostnameHostnameCharacter string1.12.0 to 4.6.10

dns.afsdb.subtypeSubtypeUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.apl.address_familyAddress FamilyUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.apl.afdlengthAddress LengthUnsigned integer (8 bits)1.4.0 to 4.6.10

dns.apl.afdpart.dataAddressByte sequence1.12.0 to 4.6.10

dns.apl.afdpart.ipv4AddressIPv4 address1.12.0 to 4.6.10

dns.apl.afdpart.ipv6AddressIPv6 address1.12.0 to 4.6.10

dns.apl.coded.prefixPrefix LengthUnsigned integer (8 bits)1.4.13 to 1.10.14

dns.apl.coded_prefixPrefix LengthUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.apl.negationNegation FlagBoolean1.4.0 to 4.6.10

dns.caa.flagsCAA FlagsUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.caa.flags.issuer_criticalIssuer CriticalBoolean1.12.0 to 4.6.10

dns.caa.iodefReport URLCharacter string1.12.0 to 4.6.10

dns.caa.issueIssueCharacter string1.12.0 to 4.6.10

dns.caa.issuewildIssue WildcardCharacter string1.12.0 to 4.6.10

dns.caa.tagTagCharacter string1.12.0 to 4.6.10

dns.caa.tag_lengthTag lengthUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.caa.unknownUnknown tagCharacter string1.12.0 to 4.6.10

dns.caa.valueValueCharacter string1.12.0 to 4.6.10

dns.cert.algorithmAlgorithmUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.cert.certificateCertificate (or CRL)Byte sequence1.12.0 to 4.6.10

dns.cert.key_tagKey TagUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.cert.typeTypeUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.cnameCNAMECharacter string1.12.0 to 4.6.10

dns.count.add_rrAdditional RRsUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.count.answersAnswer RRsUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.count.auth_rrAuthority RRsUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.count.labelsLabel CountUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.count.prerequisitesPrerequisitesUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.count.queriesQuestionsUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.count.updatesUpdatesUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.count.zonesZonesUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.csync.flagsFlagsUnsigned integer (16 bits)2.0.0 to 4.6.10

dns.csync.flags.immediateimmediateBoolean2.0.0 to 4.6.10

dns.csync.flags.soaminimumsoaminimumBoolean2.0.0 to 4.6.10

dns.csync.soaSOAUnsigned integer (32 bits)2.0.0 to 4.6.10

dns.csync.type_bitmapType BitmapByte sequence2.0.0 to 4.6.10

dns.dataDataByte sequence1.12.0 to 4.6.10

dns.depr.opcDeprecated opcodeLabel1.12.0 to 4.6.10

dns.dhcid.rdataDHCID DataByte sequence1.4.0 to 4.6.10

dns.dnameDnameCharacter string1.12.0 to 4.6.10

dns.dnscryptDNSCryptLabel4.4.0 to 4.6.10

dns.dnscrypt.client_magicClient MagicByte sequence4.4.0 to 4.6.10

dns.dnscrypt.esversionES VersionUnsigned integer (16 bits)4.4.0 to 4.6.10

dns.dnscrypt.magicMagicCharacter string4.4.0 to 4.6.10

dns.dnscrypt.protocol_versionProtocol VersionUnsigned integer (16 bits)4.4.0 to 4.6.10

dns.dnscrypt.resolver_public_keyResolver PKByte sequence4.4.0 to 4.6.10

dns.dnscrypt.serial_numberSerial NumberByte sequence4.4.0 to 4.6.10

dns.dnscrypt.signatureSignatureByte sequence4.4.0 to 4.6.10

dns.dnscrypt.valid_fromValid FromDate and time4.4.0 to 4.6.10

dns.dnscrypt.valid_toValid ToDate and time4.4.0 to 4.6.10

dns.dnskey.algorithmAlgorithmUnsigned integer (8 bits)1.10.0 to 4.6.10

dns.dnskey.flagsFlagsUnsigned integer (16 bits)1.10.0 to 4.6.10

dns.dnskey.flags.key_revokedKey RevokedBoolean1.10.0 to 4.6.10

dns.dnskey.flags.reservedReservedUnsigned integer (16 bits)1.10.0 to 4.6.10

dns.dnskey.flags.secure_entry_pointSecure Entry PointBoolean1.10.0 to 4.6.10

dns.dnskey.flags.zone_keyZone KeyBoolean1.10.0 to 4.6.10

dns.dnskey.key_idKey idUnsigned integer (16 bits)1.10.0 to 4.6.10

dns.dnskey.protocolProtocolUnsigned integer (8 bits)1.10.0 to 4.6.10

dns.dnskey.public_keyPublic KeyByte sequence1.10.0 to 4.6.10

dns.ds.algorithmAlgorithmUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.ds.digestDigestByte sequence1.12.0 to 4.6.10

dns.ds.digest_typeDigest TypeUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.ds.key_idKey idUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.dsoDNS Stateful OperationLabel3.4.0 to 4.6.10

dns.dso.tlvDSO TLVLabel3.4.0 to 4.6.10

dns.dso.tlv.dataDataByte sequence3.4.0 to 4.6.10

dns.dso.tlv.encpad.paddingPaddingByte sequence3.4.0 to 4.6.10

dns.dso.tlv.keepalive.inactivityInactivity TimeoutUnsigned integer (32 bits)3.4.0 to 4.6.10

dns.dso.tlv.keepalive.intervalKeepalive IntervalUnsigned integer (32 bits)3.4.0 to 4.6.10

dns.dso.tlv.lengthLengthUnsigned integer (16 bits)3.4.0 to 4.6.10

dns.dso.tlv.retrydelay.retrydelayRetry DelayUnsigned integer (32 bits)3.4.0 to 4.6.10

dns.dso.tlv.typeTypeUnsigned integer (16 bits)3.4.0 to 4.6.10

dns.dsync.schemeSchemeUnsigned integer (8 bits)4.6.0 to 4.6.10

dns.dsync.target.nameTarget Domain NameCharacter string4.6.0 to 4.6.10

dns.dsync.target.portTarget PortUnsigned integer (16 bits)4.6.0 to 4.6.10

dns.dsync.typeRR TypeUnsigned integer (16 bits)4.6.0 to 4.6.10

dns.eui48EUI48 AddressEthernet or other MAC address1.12.0 to 4.6.10

dns.eui64EUI64 AddressEUI64 address1.12.3 to 4.6.10

dns.extraneousExtraneous dataLabel4.0.0 to 4.6.10

dns.extraneous.dataExtraneous Data BytesByte sequence4.0.0 to 4.6.10

dns.extraneous.lengthExtraneous Data LengthSigned integer (32 bits)4.0.0 to 4.6.10

dns.flagsFlagsUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.flags.adAD bitBoolean4.4.0 to 4.6.10

dns.flags.authenticatedAnswer authenticatedBoolean1.0.0 to 4.6.10

dns.flags.authoritativeAuthoritativeBoolean1.0.0 to 4.6.10

dns.flags.checkdisableNon-authenticated dataBoolean1.0.0 to 4.6.10

dns.flags.conflictConflictBoolean1.2.0 to 4.6.10

dns.flags.opcodeOpcodeUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.flags.rcodeReply codeUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.flags.recavailRecursion availableBoolean1.0.0 to 4.6.10

dns.flags.recdesiredRecursion desiredBoolean1.0.0 to 4.6.10

dns.flags.responseResponseBoolean1.0.0 to 4.6.10

dns.flags.tentativeTentativeBoolean1.2.0 to 4.6.10

dns.flags.truncatedTruncatedBoolean1.0.0 to 4.6.10

dns.flags.zZBoolean1.0.0 to 4.6.10

dns.gpos.altitudeAltitudeCharacter string1.12.0 to 4.6.10

dns.gpos.altitude_lengthAltitude lengthUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.gpos.latitudeLatitudeCharacter string1.12.0 to 4.6.10

dns.gpos.latitude_lengthLatitude lengthUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.gpos.longitudeLongitudeCharacter string1.12.0 to 4.6.10

dns.gpos.longitude_lengthLongitude lengthUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.hinfo.cpuCPUCharacter string1.10.0 to 4.6.10

dns.hinfo.cpu_lengthCPU LengthUnsigned integer (8 bits)1.10.0 to 4.6.10

dns.hinfo.osOSCharacter string1.10.0 to 4.6.10

dns.hinfo.os_lengthOS LengthUnsigned integer (8 bits)1.10.0 to 4.6.10

dns.hip.hitHost Identity TagByte sequence1.4.0 to 4.6.10

dns.hip.hit.lengthHIT lengthUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.hip.hit.pk.algoPK algorithmUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.hip.pkHIP Public KeyByte sequence1.4.0 to 4.6.10

dns.hip.pk.lengthPK lengthUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.hip.rendezvous_serverRendezvous ServerCharacter string1.12.0 to 4.6.10

dns.idTransaction IDUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.idsn.addressISDN AddressCharacter string1.12.0 to 4.6.10

dns.idsn.lengthLengthUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.idsn.sa.addressSub AddressCharacter string1.12.0 to 4.6.10

dns.idsn.sa.lengthLengthUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.ilnp.l32Locator32IPv4 address1.12.0 to 4.6.10

dns.ilnp.l32.preferencePreferenceUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.ilnp.l64Locator64Byte sequence1.12.0 to 4.6.10

dns.ilnp.l64.preferencePreferenceUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.ilnp.lpLocator FQDNCharacter string1.12.0 to 4.6.10

dns.ilnp.lp.preferencePreferenceUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.ilnp.nidNodeIDByte sequence1.12.0 to 4.6.10

dns.ilnp.nid.preferencePreferenceUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.ipseckey.gateway_algorithmGateway AlgorithmUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.ipseckey.gateway_dnsDNS GatewayCharacter string1.12.0 to 4.6.10

dns.ipseckey.gateway_ipv4IPv4 GatewayIPv4 address1.12.0 to 4.6.10

dns.ipseckey.gateway_ipv6IPv6 GatewayIPv6 address1.12.0 to 4.6.10

dns.ipseckey.gateway_precedenceGateway PrecedenceUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.ipseckey.gateway_typeGateway TypeUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.ipseckey.public_keyPublic KeyByte sequence1.12.0 to 4.6.10

dns.key.algorithmAlgorithmUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.key.flagsFlagsUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.key.flags.associated_named_entityKey is associated with the named entityBoolean1.12.0 to 4.6.10

dns.key.flags.associated_userKey is associated with a userBoolean1.12.0 to 4.6.10

dns.key.flags.authenticationKey allowed for authenticationBoolean1.12.0 to 4.6.10

dns.key.flags.confidentialityKey allowed for confidentialityBoolean1.12.0 to 4.6.10

dns.key.flags.ipsecKey use with IPSECBoolean1.12.0 to 4.6.10

dns.key.flags.mimeKey use with MIME security multipartsBoolean1.12.0 to 4.6.10

dns.key.flags.requiredKey requiredBoolean1.12.0 to 4.6.10

dns.key.flags.signatorySignatoryUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.key.key_idKey IDUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.key.protocolProtocolUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.key.public_keyPublic KeyByte sequence1.12.0 to 4.6.10

dns.key_id_buffer_too_shortBuffer too short to compute a key idLabel2.0.12 to 2.0.16, 2.2.6 to 4.6.10

dns.kx.key_exchangeKey ExchangeCharacter string1.12.0 to 4.6.10

dns.kx.preferencePreferenceUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.lengthLengthUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.loc.altitudeAltitudeUnsigned integer (32 bits)1.12.0 to 4.6.10

dns.loc.horizontal_precisionHorizontal PrecisionUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.loc.latitudeLatitudeUnsigned integer (32 bits)1.12.0 to 4.6.10

dns.loc.longitudeLongitudeUnsigned integer (32 bits)1.12.0 to 4.6.10

dns.loc.sizeSizeUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.loc.unknown_dataUnknown dataByte sequence1.12.0 to 4.6.10

dns.loc.versionVersionUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.loc.vertial_precisionVertial PrecisionUnsigned integer (8 bits)1.12.0 to 2.0.16

dns.loc.vertical_precisionVertical PrecisionUnsigned integer (8 bits)2.2.0 to 4.6.10

dns.mbMailBox DomainCharacter string1.12.0 to 4.6.10

dns.mdMail DestinationCharacter string1.12.0 to 4.6.10

dns.mfMail ForwarderCharacter string1.12.0 to 4.6.10

dns.mgMail Group memberCharacter string1.12.0 to 4.6.10

dns.minfo.eError MailboxCharacter string1.12.0 to 4.6.10

dns.minfo.rResponsible MailboxCharacter string1.12.0 to 4.6.10

dns.mrMail Rename domainCharacter string1.12.0 to 4.6.10

dns.mx.mail_exchangeMail ExchangeCharacter string1.10.0 to 4.6.10

dns.mx.preferencePreferenceUnsigned integer (16 bits)1.10.0 to 4.6.10

dns.naptr.flagsFlagsCharacter string1.12.0 to 4.6.10

dns.naptr.flags_lengthFlags LengthUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.naptr.orderOrderUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.naptr.preferencePreferenceUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.naptr.regexRegexCharacter string1.12.0 to 4.6.10

dns.naptr.regex_lengthRegex LengthUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.naptr.replacementReplacementCharacter string1.12.0 to 4.6.10

dns.naptr.replacement_lengthReplacement LengthUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.naptr.serviceServiceCharacter string1.12.0 to 4.6.10

dns.naptr.service_lengthService LengthUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.nsName ServerCharacter string1.12.0 to 4.6.10

dns.nsap.rdataNSAP DataByte sequence1.4.0 to 4.6.10

dns.nsap_ptr.ownerOwnerCharacter string1.12.0 to 4.6.10

dns.nsec.next_domain_nameNext Domain NameCharacter string1.12.0 to 4.6.10

dns.nsec3.algoHash algorithmUnsigned integer (8 bits)1.2.0 to 4.6.10

dns.nsec3.flagsNSEC3 flagsUnsigned integer (8 bits)1.2.0 to 4.6.10

dns.nsec3.flags.opt_outNSEC3 Opt-out flagBoolean1.2.0 to 4.6.10

dns.nsec3.hash_lengthHash lengthUnsigned integer (8 bits)1.2.0 to 4.6.10

dns.nsec3.hash_valueNext hashed ownerCharacter string1.2.0 to 4.6.10

dns.nsec3.iterationsNSEC3 iterationsUnsigned integer (16 bits)1.2.0 to 4.6.10

dns.nsec3.salt_lengthSalt lengthUnsigned integer (8 bits)1.2.0 to 4.6.10

dns.nsec3.salt_valueSalt valueByte sequence1.2.0 to 4.6.10

dns.nullNull (data)Byte sequence1.12.0 to 4.6.10

dns.nxt.next_domain_nameNext Domain NameCharacter string1.12.0 to 4.6.10

dns.openpgpkeyOpenPGP KeyCharacter string2.0.0 to 4.6.10

dns.optOptionLabel1.12.0 to 4.6.10

dns.opt.agent_domainAgent DomainCharacter string4.4.0 to 4.6.10

dns.opt.chain.fqdnClosest Trust PointCharacter string2.2.0 to 4.6.10

dns.opt.client.addrClient SubnetByte sequence1.12.0 to 4.6.10

dns.opt.client.addr4Client SubnetIPv4 address1.12.0 to 4.6.10

dns.opt.client.addr6Client SubnetIPv6 address1.12.0 to 4.6.10

dns.opt.client.familyFamilyUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.opt.client.netmaskSource NetmaskUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.opt.client.scopeScope NetmaskUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.opt.codeOption CodeUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.opt.cookie.clientClient CookieByte sequence2.0.0 to 4.6.10

dns.opt.cookie.serverServer CookieByte sequence2.0.0 to 4.6.10

dns.opt.dataOption DataByte sequence1.12.0 to 4.6.10

dns.opt.dauDAUUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.opt.dhuDHUUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.opt.edns_tcp_keepalive.timeoutTimeoutUnsigned integer (16 bits)2.2.0 to 4.6.10

dns.opt.ext_error.extra_textExtra TextCharacter string3.6.0 to 4.6.10

dns.opt.ext_error.info_codeInfo CodeUnsigned integer (16 bits)3.6.0 to 4.6.10

dns.opt.lenOption LengthUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.opt.n3uN3UUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.opt.paddingPaddingByte sequence2.2.0 to 4.6.10

dns.opt.zoneversion.labelcountLabelcountUnsigned integer (8 bits)4.6.0 to 4.6.10

dns.opt.zoneversion.soaSOA-SERIALUnsigned integer (32 bits)4.6.0 to 4.6.10

dns.opt.zoneversion.typeTypeUnsigned integer (8 bits)4.6.0 to 4.6.10

dns.opt.zoneversion.versionVersionByte sequence4.6.0 to 4.6.10

dns.ptr.domain_nameDomain NameCharacter string1.10.0 to 4.6.10

dns.px.map400MAPX400Character string1.12.0 to 4.6.10

dns.px.map822MAP822Character string1.12.0 to 4.6.10

dns.px.preferencePreferenceUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.qry.classClassUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.qry.nameNameCharacter string1.0.0 to 4.6.10

dns.qry.name.lenName LengthUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.qry.qu"QU" questionBoolean1.0.0 to 4.6.10

dns.qry.typeTypeUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.resp.addrAddrIPv4 address1.4.0 to 1.10.14

dns.resp.cache_flushCache flushBoolean1.0.0 to 4.6.10

dns.resp.classClassUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.resp.edns0_versionEDNS0 versionUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.resp.ext_rcodeHigher bits in extended RCODEUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.resp.lenData lengthUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.resp.nameNameCharacter string1.0.0 to 4.6.10

dns.resp.nsName ServerCharacter string1.6.0 to 1.10.14

dns.resp.primarynamePrimarynameCharacter string1.6.0 to 1.10.14

dns.resp.ttlTime to liveUnsigned integer (32 bits)1.0.0 to 4.6.10

dns.resp.typeTypeUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.resp.udp_payload_sizeUDP payload sizeUnsigned integer (16 bits)1.10.0 to 1.10.14

dns.resp.zZUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.resp.z.doDO bitBoolean1.12.0 to 4.6.10

dns.resp.z.reservedReservedUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.response_inResponse InFrame number1.0.0 to 4.6.10

dns.response_missingDNS response missingLabel4.4.0 to 4.6.10

dns.response_toRequest InFrame number1.0.0 to 4.6.10

dns.retransmissionRetransmissionBoolean2.6.0 to 4.6.10

dns.retransmit_requestDNS query retransmissionLabel2.6.0 to 4.6.10

dns.retransmit_request_inRetransmitted request. Original request inFrame number2.6.0 to 4.6.10

dns.retransmit_responseDNS response retransmissionLabel2.6.0 to 4.6.10

dns.retransmit_response_inRetransmitted response. Original response inFrame number2.6.0 to 4.6.10

dns.rp.mailboxMailboxCharacter string1.12.0 to 4.6.10

dns.rp.txt_rrTXT RRCharacter string1.12.0 to 4.6.10

dns.rr.optOptionLabel1.10.0 to 1.10.14

dns.rr.opt.bad_lengthLength too long for any type of IP address.Label1.12.0 to 4.6.10

dns.rr.opt.client.addrClient SubnetByte sequence1.10.0 to 1.10.14

dns.rr.opt.client.addr4Client SubnetIPv4 address1.10.0 to 1.10.14

dns.rr.opt.client.addr6Client SubnetIPv6 address1.10.0 to 1.10.14

dns.rr.opt.client.familyFamilyUnsigned integer (16 bits)1.10.0 to 1.10.14

dns.rr.opt.client.netmaskSource NetmaskUnsigned integer (8 bits)1.10.0 to 1.10.14

dns.rr.opt.client.scopeScope NetmaskUnsigned integer (8 bits)1.10.0 to 1.10.14

dns.rr.opt.codeOption CodeUnsigned integer (16 bits)1.10.0 to 1.10.14

dns.rr.opt.dataOption DataByte sequence1.10.0 to 1.10.14

dns.rr.opt.lenOption LengthUnsigned integer (16 bits)1.10.0 to 1.10.14

dns.rr.udp_payload_sizeUDP payload sizeUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.rrsig.algorithmAlgorithmUnsigned integer (8 bits)1.10.0 to 4.6.10

dns.rrsig.key_tagKey TagUnsigned integer (16 bits)1.10.0 to 4.6.10

dns.rrsig.labelsLabelsUnsigned integer (8 bits)1.10.0 to 4.6.10

dns.rrsig.original_ttlOriginal TTLUnsigned integer (32 bits)1.10.0 to 4.6.10

dns.rrsig.signatureSignatureByte sequence1.10.0 to 4.6.10

dns.rrsig.signature_expirationSignature ExpirationDate and time1.10.0 to 4.6.10

dns.rrsig.signature_inceptionSignature InceptionDate and time1.10.0 to 4.6.10

dns.rrsig.signers_nameSigner's nameCharacter string1.10.0 to 4.6.10

dns.rrsig.type_coveredType CoveredUnsigned integer (16 bits)1.10.0 to 4.6.10

dns.rt.intermediate_hostIntermediate HostnameCharacter string1.12.0 to 4.6.10

dns.rt.subtypePreferenceUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.soa.expire_limitExpire limitUnsigned integer (32 bits)1.10.0 to 4.6.10

dns.soa.minimum_ttlMinimum TTLUnsigned integer (32 bits)3.6.0 to 4.6.10

dns.soa.mininum_ttlMinimum TTLUnsigned integer (32 bits)1.10.0 to 3.4.16

dns.soa.mnamePrimary name serverCharacter string1.10.0 to 4.6.10

dns.soa.refresh_intervalRefresh IntervalUnsigned integer (32 bits)1.10.0 to 4.6.10

dns.soa.retry_intervalRetry IntervalUnsigned integer (32 bits)1.10.0 to 4.6.10

dns.soa.rnameResponsible authority's mailboxCharacter string1.10.0 to 4.6.10

dns.soa.rname.nameResponsible authority's mailbox nameCharacter string4.6.0 to 4.6.10

dns.soa.serial_numberSerial NumberUnsigned integer (32 bits)1.10.0 to 4.6.10

dns.spfSPFCharacter string1.10.0 to 4.6.10

dns.spf.lengthSPF LengthUnsigned integer (8 bits)1.10.0 to 4.6.10

dns.srv.instanceInstanceCharacter string4.2.0 to 4.6.10

dns.srv.nameNameCharacter string1.6.0 to 4.6.10

dns.srv.portPortUnsigned integer (16 bits)1.10.0 to 4.6.10

dns.srv.priorityPriorityUnsigned integer (16 bits)1.10.0 to 4.6.10

dns.srv.protoProtocolCharacter string1.6.0 to 4.6.10

dns.srv.serviceServiceCharacter string1.6.0 to 4.6.10

dns.srv.targetTargetCharacter string1.10.0 to 4.6.10

dns.srv.weightWeightUnsigned integer (16 bits)1.10.0 to 4.6.10

dns.sshfp.algorithmAlgorithmUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.sshfp.fingerprintFingerprintByte sequence1.4.0 to 4.6.10

dns.sshfp.fingerprint.typeFingerprint typeUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.svcb.svcparamSvcParamLabel3.4.0 to 4.6.10

dns.svcb.svcparam.alpnALPNCharacter string3.4.0 to 4.6.10

dns.svcb.svcparam.alpn.lengthALPN lengthUnsigned integer (8 bits)3.4.0 to 4.6.10

dns.svcb.svcparam.dohpathDoH pathCharacter string4.2.0 to 4.6.10

dns.svcb.svcparam.echconfigECHConfigByte sequence3.6.0 to 4.0.17

dns.svcb.svcparam.echoconfigEchoConfigByte sequence3.4.0 to 3.4.16

dns.svcb.svcparam.ipv4hint.ipIPIPv4 address3.4.0 to 4.6.10

dns.svcb.svcparam.ipv6hint.ipIPIPv6 address3.4.0 to 4.6.10

dns.svcb.svcparam.keySvcParamKeyUnsigned integer (16 bits)3.4.0 to 4.6.10

dns.svcb.svcparam.mandatory.keyMandatory keyUnsigned integer (16 bits)3.4.0 to 4.6.10

dns.svcb.svcparam.odohconfigODoHConfigByte sequence3.6.0 to 4.6.10

dns.svcb.svcparam.portPortUnsigned integer (16 bits)3.4.0 to 4.6.10

dns.svcb.svcparam.valueSvcParamValueByte sequence3.4.0 to 4.6.10

dns.svcb.svcparam.value.lengthSvcParamValue lengthUnsigned integer (16 bits)3.4.0 to 4.6.10

dns.svcb.svcparamsSvcParamsLabel3.4.0 to 3.4.16

dns.svcb.svcprioritySvcPriorityUnsigned integer (16 bits)3.4.0 to 4.6.10

dns.svcb.targetnameTargetNameCharacter string3.4.0 to 4.6.10

dns.t_key.flagsFlagsUnsigned integer (16 bits)1.10.0 to 1.10.14

dns.t_key.flags.associated_named_entityKey is associated with the named entityBoolean1.10.0 to 1.10.14

dns.t_key.flags.associated_userKey is associated with a userBoolean1.10.0 to 1.10.14

dns.t_key.flags.authenticationKey allowed for authenticationBoolean1.10.0 to 1.10.14

dns.t_key.flags.confidentialityKey allowed for confidentialityBoolean1.10.0 to 1.10.14

dns.t_key.flags.ipsecKey use with IPSECBoolean1.10.0 to 1.10.14

dns.t_key.flags.mimeKey use with MIME security multipartsBoolean1.10.0 to 1.10.14

dns.t_key.flags.requiredKey requiredBoolean1.10.0 to 1.10.14

dns.t_key.flags.signatorySignatoryUnsigned integer (16 bits)1.10.0 to 1.10.14

dns.timeTimeTime offset1.0.0 to 4.6.10

dns.tkey.algo_nameAlgorithm nameCharacter string1.12.0 to 4.6.10

dns.tkey.errorErrorUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.tkey.key_dataKey DataByte sequence1.12.0 to 4.6.10

dns.tkey.key_sizeKey SizeUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.tkey.modeModeUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.tkey.other_dataOther DataByte sequence1.12.0 to 4.6.10

dns.tkey.other_sizeOther SizeUnsigned integer (16 bits)1.12.0 to 4.6.10

dns.tkey.signature_expirationSignature ExpirationDate and time1.12.0 to 4.6.10

dns.tkey.signature_inceptionSignature InceptionDate and time1.12.0 to 4.6.10

dns.tlsa.certificate_association_dataCertificate Association DataByte sequence1.10.0 to 4.6.10

dns.tlsa.certificate_usageCertificate UsageUnsigned integer (8 bits)1.10.0 to 4.6.10

dns.tlsa.matching_typeMatching TypeUnsigned integer (8 bits)1.10.0 to 4.6.10

dns.tlsa.selectorSelectorUnsigned integer (8 bits)1.10.0 to 4.6.10

dns.tsig.algorithm_nameAlgorithm NameCharacter string1.0.0 to 4.6.10

dns.tsig.errorErrorUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.tsig.fudgeFudgeUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.tsig.macMACLabel1.0.0 to 4.6.10

dns.tsig.mac_sizeMAC SizeUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.tsig.noalgNo dissector for algorithmLabel1.12.0 to 4.6.10

dns.tsig.original_idOriginal IdUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.tsig.other_dataOther DataByte sequence1.0.0 to 4.6.10

dns.tsig.other_lenOther LenUnsigned integer (16 bits)1.0.0 to 4.6.10

dns.tsig.time_signedTime SignedDate and time1.12.0 to 4.6.10

dns.ttl.high_bit_setThe uppermost bit of the TTL is set (RFC 2181, section 8)Label2.6.14 to 2.6.20, 3.0.8 to 4.6.10

dns.ttl.negativeTTL can't be negativeLabel1.12.0 to 2.6.13, 3.0.0 to 3.0.7

dns.txtTXTCharacter string1.10.0 to 4.6.10

dns.txt.lengthTXT LengthUnsigned integer (8 bits)1.10.0 to 4.6.10

dns.undecoded.typeUndecoded optionLabel1.12.0 to 4.6.10

dns.unsolicitedUnsolicitedBoolean2.6.0 to 4.6.10

dns.wins.cache_timeoutCache timeoutUnsigned integer (32 bits)1.12.0 to 4.6.10

dns.wins.local_flagLocal FlagBoolean1.12.0 to 4.6.10

dns.wins.lookup_timeoutLookup timeoutUnsigned integer (32 bits)1.12.0 to 4.6.10

dns.wins.nb_wins_serversNumber of WINS serversUnsigned integer (32 bits)1.12.0 to 4.6.10

dns.wins.wins_serverWINS Server AddressIPv4 address1.12.0 to 4.6.10

dns.winsr.cache_timeoutCache timeoutUnsigned integer (32 bits)1.12.0 to 4.6.10

dns.winsr.local_flagLocal FlagBoolean1.12.0 to 4.6.10

dns.winsr.lookup_timeoutLookup timeoutUnsigned integer (32 bits)1.12.0 to 4.6.10

dns.winsr.name_result_domainName Result DomainCharacter string1.12.0 to 4.6.10

dns.wks.addressAddressIPv4 address1.10.0 to 4.6.10

dns.wks.bitsBitsUnsigned integer (8 bits)1.10.0 to 4.6.10

dns.wks.protocolProtocolUnsigned integer (8 bits)1.10.0 to 4.6.10

dns.x25.lengthLengthUnsigned integer (8 bits)1.12.0 to 4.6.10

dns.x25.psdn_addressPSDN-AddressCharacter string1.12.0 to 4.6.10

dns.xpf.destination_ipv4IPv4 DestinationIPv4 address2.6.0 to 4.6.10

dns.xpf.destination_ipv6IPv6 DestinationIPv6 address2.6.0 to 4.6.10

dns.xpf.dportDestination portUnsigned integer (16 bits)2.6.0 to 4.6.10

dns.xpf.ip_versionIP VersionUnsigned integer (16 bits)2.6.0 to 4.6.10

dns.xpf.protocolProtocolUnsigned integer (8 bits)2.6.0 to 4.6.10

dns.xpf.source_ipv4IPv4 SourceIPv4 address2.6.0 to 4.6.10

dns.xpf.source_ipv6IPv6 SourceIPv6 address2.6.0 to 4.6.10

dns.xpf.sportSource portUnsigned integer (16 bits)2.6.0 to 4.6.10

dns.zonemd.digestDigestByte sequence3.6.0 to 4.6.10

dns.zonemd.hash_algoHash AlgorithmUnsigned integer (8 bits)3.6.0 to 4.6.10

dns.zonemd.schemeSchemeUnsigned integer (8 bits)3.6.0 to 4.6.10

dns.zonemd.serialSerialUnsigned integer (32 bits)3.6.0 to 4.6.10

hf.dns.apl.coded.prefixPrefix LengthUnsigned integer (8 bits)1.4.0 to 1.4.12

Find out more about the new WCA certification

## tcp / Overview

Wireshark • Go Deep | Display Filter Reference: Transmission Control Protocol

## tcp / Display Filter Reference: Transmission Control Protocol

Protocol field name: tcp

Versions: 1.0.0 to 4.6.10

Back to Display Filter Reference

 Field name
 Description
 Type
 Versions

mptcp.analysis.echoed_key_mismatchExpert InfoLabel2.0.0 to 2.0.16

mptcp.analysis.missing_algorithmExpert InfoLabel2.0.0 to 2.0.16

mptcp.analysis.unexpected_idsnExpert InfoLabel2.0.0 to 2.0.16

mptcp.analysis.unsupported_algorithmExpert InfoLabel2.0.0 to 2.0.16

mptcp.connection.echoed_key_mismatchThe echoed key in the ACK of the MPTCP handshake does not match the key of the SYN/ACKLabel2.2.0 to 4.6.10

mptcp.connection.missing_algorithmNo crypto algorithm specifiedLabel2.2.0 to 4.6.10

mptcp.connection.unsupported_algorithmUnsupported algorithmLabel2.2.0 to 4.6.10

mptcp.dss.infinite_mappingFallback to infinite mappingLabel2.2.0 to 4.6.10

mptcp.dss.missing_mappingNo mapping availableLabel2.2.0 to 4.6.10

tcp.ackAcknowledgment NumberUnsigned integer (32 bits)1.0.0 to 4.6.10

tcp.ack.nonzeroThe acknowledgment number field is nonzero while the ACK flag is not setLabel1.12.0 to 4.6.10

tcp.ack_rawAcknowledgment number (raw)Unsigned integer (32 bits)3.2.0 to 4.6.10

tcp.analysisSEQ/ACK analysisLabel1.8.0 to 4.6.10

tcp.analysis.ack_lost_segmentACKed segment that wasn't captured (common at capture start)Label1.0.0 to 4.6.10

tcp.analysis.ack_rttThe RTT to ACK the segment wasTime offset1.0.0 to 4.6.10

tcp.analysis.acks_frameThis is an ACK to the segment in frameFrame number1.0.0 to 4.6.10

tcp.analysis.ambiguous_ackAmbiguous ACK following Karn's definitionLabel4.6.0 to 4.6.10

tcp.analysis.bytes_in_flightBytes in flightUnsigned integer (32 bits)1.2.0 to 4.6.10

tcp.analysis.duplicate_ackDuplicate ACKLabel1.0.0 to 4.6.10

tcp.analysis.duplicate_ack_frameDuplicate to the ACK in frameFrame number1.0.0 to 4.6.10

tcp.analysis.duplicate_ack_numDuplicate ACK #Unsigned integer (32 bits)1.0.0 to 4.6.10

tcp.analysis.fast_retransmissionThis frame is a (suspected) fast retransmissionLabel1.0.0 to 4.6.10

tcp.analysis.flagsTCP Analysis FlagsLabel1.0.0 to 4.6.10

tcp.analysis.initial_rttiRTTTime offset1.12.0 to 4.6.10

tcp.analysis.keep_aliveTCP keep-alive segmentLabel1.0.0 to 4.6.10

tcp.analysis.keep_alive_ackACK to a TCP keep-alive segmentLabel1.0.0 to 4.6.10

tcp.analysis.lost_segmentPrevious segment(s) not captured (common at capture start)Label1.0.0 to 4.6.10

tcp.analysis.out_of_orderThis frame is a (suspected) out-of-order segmentLabel1.0.0 to 4.6.10

tcp.analysis.partial_ackPartial Acknowledgement of a segmentLabel4.4.0 to 4.6.10

tcp.analysis.push_bytes_sentBytes sent since last PSH flagUnsigned integer (32 bits)2.2.0 to 4.6.10

tcp.analysis.retransmissionThis frame is a (suspected) retransmissionLabel1.0.0 to 4.6.10

tcp.analysis.reused_portsA new tcp session is started with the same ports as an earlier session in this traceLabel1.0.0 to 4.6.10

tcp.analysis.rtoThe RTO for this segment wasTime offset1.0.0 to 4.6.10

tcp.analysis.rto_frameRTO based on delta from frameFrame number1.0.0 to 4.6.10

tcp.analysis.scps_capableConnection establish acknowledge (SYN+ACK): SCPS Capabilities NegotiatedLabel4.4.6 to 4.6.10

tcp.analysis.spurious_retransmissionThis frame is a (suspected) spurious retransmissionLabel1.12.0 to 4.6.10

tcp.analysis.tfo_ackTCP SYN-ACK accepting TFO dataLabel3.4.0 to 4.6.10

tcp.analysis.tfo_ignoredTCP SYN-ACK ignoring TFO dataLabel3.4.0 to 4.6.10

tcp.analysis.tfo_synTCP SYN with TFO CookieLabel2.0.0 to 4.6.10

tcp.analysis.window_fullTCP window specified by the receiver is now completely fullLabel1.0.0 to 4.6.10

tcp.analysis.window_updateTCP window updateLabel1.0.0 to 4.6.10

tcp.analysis.zero_windowTCP Zero Window segmentLabel1.0.0 to 4.6.10

tcp.analysis.zero_window_probeTCP Zero Window ProbeLabel1.0.0 to 4.6.10

tcp.analysis.zero_window_probe_ackACK to a TCP Zero Window ProbeLabel1.0.0 to 4.6.10

tcp.bogus_header_lengthBogus TCP Header lengthLabel3.0.0 to 4.6.10

tcp.checksumChecksumUnsigned integer (16 bits)1.0.0 to 4.6.10

tcp.checksum.ffffTCP Checksum 0xffff instead of 0x0000 (see RFC 1624)Label1.12.0 to 4.6.10

tcp.checksum.partialPartial (pseudo header) checksum (likely caused by "TCP checksum offload")Label4.2.0 to 4.6.10

tcp.checksum.statusChecksum StatusUnsigned integer (8 bits)2.2.0 to 4.6.10

tcp.checksum_badBad ChecksumBoolean1.0.0 to 2.0.16

tcp.checksum_bad.expertBad checksumLabel1.12.0 to 4.6.10

tcp.checksum_calculatedCalculated ChecksumUnsigned integer (16 bits)1.12.0 to 4.6.10

tcp.checksum_goodGood ChecksumBoolean1.0.0 to 2.0.16

tcp.completenessConversation completenessUnsigned integer (8 bits)3.6.0 to 4.6.10

tcp.completeness.ackACKBoolean4.2.0 to 4.6.10

tcp.completeness.dataDataBoolean4.2.0 to 4.6.10

tcp.completeness.finFINBoolean4.2.0 to 4.6.10

tcp.completeness.rstRSTBoolean4.2.0 to 4.6.10

tcp.completeness.strCompleteness FlagsCharacter string4.2.0 to 4.6.10

tcp.completeness.synSYNBoolean4.2.0 to 4.6.10

tcp.completeness.syn-ackSYN-ACKBoolean4.2.0 to 4.6.10

tcp.connection.finConnection finish (FIN)Label1.12.0 to 4.6.10

tcp.connection.fin_activeThis frame initiates the connection closingLabel3.6.0 to 4.6.10

tcp.connection.fin_passiveThis frame undergoes the connection closingLabel3.6.0 to 4.6.10

tcp.connection.rstConnection reset (RST)Label1.12.0 to 4.6.10

tcp.connection.sackConnection establish acknowledge (SYN+ACK)Label1.12.0 to 3.2.18

tcp.connection.synConnection establish request (SYN)Label1.12.0 to 4.6.10

tcp.connection.synackConnection establish acknowledge (SYN+ACK)Label3.4.0 to 4.6.10

tcp.continuation_toThis is a continuation to the PDU in frameFrame number1.0.0 to 4.6.10

tcp.dataTCP segment dataByte sequence1.4.5 to 1.8.15

tcp.dstportDestination PortUnsigned integer (16 bits)1.0.0 to 4.6.10

tcp.fin_retransmissionRetransmission of FIN from frameFrame number2.0.0 to 4.6.10

tcp.flagsFlagsUnsigned integer (16 bits)1.0.0 to 4.6.10

tcp.flags.aceACEUnsigned integer (8 bits)4.0.0 to 4.6.10

tcp.flags.ackAcknowledgmentBoolean1.0.0 to 4.6.10

tcp.flags.aeAccurate ECNBoolean4.0.0 to 4.6.10

tcp.flags.cwrCongestion Window ReducedBoolean1.0.0 to 4.6.10

tcp.flags.eceECN-EchoBoolean4.0.0 to 4.6.10

tcp.flags.ecnECN-EchoBoolean1.0.0 to 3.6.24

tcp.flags.finFinBoolean1.0.0 to 4.6.10

tcp.flags.nsNonceBoolean1.4.1 to 3.6.24

tcp.flags.pushPushBoolean1.0.0 to 4.6.10

tcp.flags.resReservedBoolean1.4.1 to 4.6.10

tcp.flags.resetResetBoolean1.0.0 to 4.6.10

tcp.flags.strTCP FlagsCharacter string2.0.0 to 4.6.10

tcp.flags.synSynBoolean1.0.0 to 4.6.10

tcp.flags.urgUrgentBoolean1.0.0 to 4.6.10

tcp.hdr_lenHeader LengthUnsigned integer (8 bits)1.0.0 to 4.6.10

tcp.lenTCP Segment LenUnsigned integer (32 bits)1.0.0 to 4.6.10

tcp.non_zero_bytes_after_eolNon zero bytes in option space after EOL optionLabel4.0.0 to 4.6.10

tcp.nop4 NOP in a row - a router may have removed some optionsLabel2.4.0 to 4.6.10

tcp.nstrace.rst.window_error_codeNetScaler TCP Reset Window Error CodeCharacter string4.4.0 to 4.6.10

tcp.nxtseqNext Sequence NumberUnsigned integer (32 bits)1.0.0 to 4.6.10

tcp.option.len.invalidInvalid length for optionLabel1.12.0 to 4.6.10

tcp.option_kindKindUnsigned integer (8 bits)1.6.0 to 4.6.10

tcp.option_lenLengthUnsigned integer (8 bits)1.6.0 to 4.6.10

tcp.optionsTCP OptionsByte sequence1.0.0 to 4.6.10

tcp.options.acc_ecn.ecebAccurate ECN Echo CE Byte CounterUnsigned integer (24 bits)4.0.0 to 4.6.10

tcp.options.acc_ecn.ee0bAccurate ECN Echo ECT(0) Byte CounterUnsigned integer (24 bits)4.0.0 to 4.6.10

tcp.options.acc_ecn.ee1bAccurate ECN Echo ECT(1) Byte CounterUnsigned integer (24 bits)4.0.0 to 4.6.10

tcp.options.ao.keyidAO KeyIDUnsigned integer (8 bits)3.6.0 to 4.6.10

tcp.options.ao.macAO MACByte sequence3.6.0 to 4.6.10

tcp.options.ao.rnextkeyidAO RNextKeyIDUnsigned integer (8 bits)3.6.0 to 4.6.10

tcp.options.ccTCP CC OptionBoolean1.0.0 to 2.2.17

tcp.options.cc_valueTCP CC OptionUnsigned integer (32 bits)2.4.0 to 4.6.10

tcp.options.ccechoTCP CC Echo OptionBoolean1.0.0 to 1.8.15

tcp.options.ccnewTCP CC New OptionBoolean1.0.0 to 1.8.15

tcp.options.echoTCP Echo OptionBoolean1.0.0 to 2.2.17

tcp.options.echo_replyTCP Echo Reply OptionBoolean1.0.0 to 1.8.15

tcp.options.echo_valueTCP Echo OptionUnsigned integer (32 bits)2.4.0 to 4.6.10

tcp.options.experimentalTCP Option - ExperimentalByte sequence1.8.0 to 2.2.17

tcp.options.experimental.dataDataByte sequence1.8.0 to 4.6.10

tcp.options.experimental.exidExperiment IdentifierUnsigned integer (16 bits)4.0.0 to 4.6.10

tcp.options.experimental.magic_numberMagic NumberUnsigned integer (16 bits)1.10.0 to 3.6.24

tcp.options.md5TCP MD5 OptionBoolean1.0.0 to 1.8.15

tcp.options.md5.digestMD5 digestByte sequence2.4.0 to 4.6.10

tcp.options.moodTCP Mood OptionBoolean1.4.0 to 1.4.10, 1.6.0 to 1.6.4

tcp.options.mood_valTCP Mood Option ValueCharacter string1.4.0 to 1.4.10, 1.6.0 to 1.6.4

tcp.options.mptcp.addaddrtrunchmacTruncated HMACUnsigned integer (64 bits)2.2.0 to 4.6.10

tcp.options.mptcp.addridAddress IDUnsigned integer (8 bits)1.8.0 to 4.6.10

tcp.options.mptcp.backup.flagBackup flagUnsigned integer (8 bits)1.8.0 to 4.6.10

tcp.options.mptcp.checksumChecksumUnsigned integer (16 bits)1.8.0 to 4.6.10

tcp.options.mptcp.checksumreq.flagsChecksum requiredUnsigned integer (8 bits)1.8.0 to 4.6.10

tcp.options.mptcp.dataackMultipath TCP Data ACKUnsigned integer (64 bits)1.8.0 to 1.12.13

tcp.options.mptcp.dataack8.flagData ACK is 8 octetsUnsigned integer (8 bits)1.8.0 to 4.6.10

tcp.options.mptcp.dataackpresent.flagData ACK is presentUnsigned integer (8 bits)1.8.0 to 4.6.10

tcp.options.mptcp.datafin.flagDATA_FINUnsigned integer (8 bits)1.8.0 to 4.6.10

tcp.options.mptcp.datalvllenData-level LengthUnsigned integer (16 bits)1.8.0 to 4.6.10

tcp.options.mptcp.dataseqnoMultipath TCP Data Sequence NumberUnsigned integer (64 bits)1.8.0 to 1.12.13

tcp.options.mptcp.dseqn8.flagData Sequence Number is 8 octetsUnsigned integer (8 bits)1.8.0 to 4.6.10

tcp.options.mptcp.dseqnpresent.flagData Sequence Number, Subflow Sequence Number, Data-level Length, Checksum presentUnsigned integer (8 bits)1.8.0 to 4.6.10

tcp.options.mptcp.echoEchoUnsigned integer (8 bits)3.4.0 to 4.6.10

tcp.options.mptcp.extensibility.flagExtensibilityUnsigned integer (8 bits)2.0.0 to 4.6.10

tcp.options.mptcp.flag_T.flagTransientBoolean3.6.0 to 4.6.10

tcp.options.mptcp.flag_U.flagFlag UBoolean3.6.0 to 4.6.10

tcp.options.mptcp.flag_V.flagFlag VBoolean3.6.0 to 4.6.10

tcp.options.mptcp.flag_W.flagFlag WBoolean3.6.0 to 4.6.10

tcp.options.mptcp.flagsMultipath TCP flagsUnsigned integer (8 bits)1.8.0 to 4.6.10

tcp.options.mptcp.ipv4Advertised IPv4 AddressIPv4 address1.8.0 to 4.6.10

tcp.options.mptcp.ipv6Advertised IPv6 AddressIPv6 address1.8.0 to 4.6.10

tcp.options.mptcp.ipverIP versionUnsigned integer (8 bits)1.8.0 to 4.6.10

tcp.options.mptcp.nomoresubflows.flagDo not attempt to establish new subflows to this address and portUnsigned integer (8 bits)3.6.0 to 4.6.10

tcp.options.mptcp.portAdvertised portUnsigned integer (16 bits)1.8.0 to 4.6.10

tcp.options.mptcp.rawdataackOriginal MPTCP Data ACKUnsigned integer (64 bits)2.0.0 to 4.6.10

tcp.options.mptcp.rawdataseqnoData Sequence NumberUnsigned integer (64 bits)2.0.0 to 4.6.10

tcp.options.mptcp.recvkeyReceiver's KeyUnsigned integer (64 bits)1.8.0 to 4.6.10

tcp.options.mptcp.recvtokReceiver's TokenUnsigned integer (32 bits)1.8.0 to 4.6.10

tcp.options.mptcp.reservedReservedUnsigned integer (16 bits)2.0.0 to 4.6.10

tcp.options.mptcp.reserved.flagReservedUnsigned integer (8 bits)2.0.0 to 4.6.10

tcp.options.mptcp.rst_reasonTCPRST ReasonUnsigned integer (8 bits)3.6.0 to 4.6.10

tcp.options.mptcp.sendhmacSender's HMACByte sequence2.0.0 to 4.6.10

tcp.options.mptcp.sendkeySender's KeyUnsigned integer (64 bits)1.8.0 to 4.6.10

tcp.options.mptcp.sendmacMultipath TCP Sender's MACUnsigned integer (32 bits)1.8.0 to 1.12.13

tcp.options.mptcp.sendrandSender's Random NumberUnsigned integer (32 bits)1.8.0 to 4.6.10

tcp.options.mptcp.sendtrunchmacSender's Truncated HMACUnsigned integer (64 bits)2.0.0 to 4.6.10

tcp.options.mptcp.sendtruncmacMultipath TCP Sender's Truncated MACUnsigned integer (64 bits)1.8.0 to 1.12.13

tcp.options.mptcp.sha1.flagUse HMAC-SHA1Unsigned integer (8 bits)1.8.0 to 4.6.10

tcp.options.mptcp.sha256.flagUse HMAC-SHA256Unsigned integer (8 bits)3.2.0 to 4.6.10

tcp.options.mptcp.subflowseqnoSubflow Sequence NumberUnsigned integer (32 bits)1.8.0 to 4.6.10

tcp.options.mptcp.subtypeMultipath TCP subtypeUnsigned integer (8 bits)1.8.0 to 4.6.10

tcp.options.mptcp.versionMultipath TCP versionUnsigned integer (8 bits)1.8.0 to 4.6.10

tcp.options.mssTCP MSS OptionLabel1.0.0 to 2.2.17

tcp.options.mss.absentThe SYN packet does not contain a MSS optionLabel3.2.0 to 4.6.10

tcp.options.mss.exceededThis packet's length exceeds MSS (common with TSO or incomplete conversations)Label4.6.0 to 4.6.10

tcp.options.mss.presentThe non-SYN packet does contain a MSS optionLabel3.2.0 to 4.6.10

tcp.options.mss_valMSS ValueUnsigned integer (16 bits)1.0.0 to 4.6.10

tcp.options.qsTCP QS OptionBoolean1.0.0 to 2.2.17

tcp.options.qs.rateQS RateUnsigned integer (8 bits)2.4.0 to 4.6.10

tcp.options.qs.ttl_diffQS RateUnsigned integer (8 bits)2.4.0 to 4.6.10

tcp.options.rvbd.probeRiverbed ProbeBoolean1.6.0 to 2.2.17

tcp.options.rvbd.probe.appli_verApplication VersionUnsigned integer (16 bits)1.6.0 to 4.6.10

tcp.options.rvbd.probe.client.ipClient IPIPv4 address1.6.0 to 4.6.10

tcp.options.rvbd.probe.flagsProbe FlagsUnsigned integer (8 bits)1.6.0 to 4.6.10

tcp.options.rvbd.probe.flags.lastLast NotifyBoolean1.6.0 to 4.6.10

tcp.options.rvbd.probe.flags.notcfeNot CFEBoolean1.6.0 to 4.6.10

tcp.options.rvbd.probe.flags.probeDisable Probe Cache on CSHBoolean1.6.0 to 4.6.10

tcp.options.rvbd.probe.flags.serverSSH outer to server establishedBoolean1.6.0 to 4.6.10

tcp.options.rvbd.probe.flags.sslSSL EnabledBoolean1.6.0 to 4.6.10

tcp.options.rvbd.probe.lenLengthUnsigned integer (8 bits)1.6.0 to 2.4.16

tcp.options.rvbd.probe.proberCSH IPIPv4 address1.6.0 to 4.6.10

tcp.options.rvbd.probe.proxy.ipSSH IPIPv4 address1.6.0 to 4.6.10

tcp.options.rvbd.probe.proxy.portSSH PortUnsigned integer (16 bits)1.6.0 to 4.6.10

tcp.options.rvbd.probe.reservedReservedUnsigned integer (8 bits)2.0.0 to 4.6.10

tcp.options.rvbd.probe.storeidCFE Store IDUnsigned integer (32 bits)1.6.0 to 4.6.10

tcp.options.rvbd.probe.type1TypeUnsigned integer (8 bits)1.6.0 to 4.6.10

tcp.options.rvbd.probe.type2TypeUnsigned integer (8 bits)1.6.0 to 4.6.10

tcp.options.rvbd.probe.versionVersionUnsigned integer (8 bits)1.6.0 to 4.6.10

tcp.options.rvbd.probe.version_rawVersionUnsigned integer (8 bits)1.6.0 to 4.6.10

tcp.options.rvbd.trpyRiverbed TransparencyBoolean1.6.0 to 2.2.17

tcp.options.rvbd.trpy.client.portOut of band connection Client PortUnsigned integer (16 bits)1.6.0 to 4.6.10

tcp.options.rvbd.trpy.dst.ipDst SH IP AddrIPv4 address1.6.0 to 4.6.10

tcp.options.rvbd.trpy.dst.portDst SH Inner PortUnsigned integer (16 bits)1.6.0 to 4.6.10

tcp.options.rvbd.trpy.flagsTransparency OptionsUnsigned integer (16 bits)1.6.0 to 4.6.10

tcp.options.rvbd.trpy.flags.chksumReservedBoolean1.6.0 to 4.6.10

tcp.options.rvbd.trpy.flags.fw_rstEnable Transparency FW feature on All FWsBoolean1.6.0 to 4.6.10

tcp.options.rvbd.trpy.flags.fw_rst_innerEnable Inner FW feature on All FWsBoolean1.6.0 to 4.6.10

tcp.options.rvbd.trpy.flags.fw_rst_probeEnable FW traversal featureBoolean1.6.0 to 4.6.10

tcp.options.rvbd.trpy.flags.modeTransparency ModeBoolean1.6.0 to 4.6.10

tcp.options.rvbd.trpy.flags.oobOut of band connectionBoolean1.6.0 to 4.6.10

tcp.options.rvbd.trpy.src.ipSrc SH IP AddrIPv4 address1.6.0 to 4.6.10

tcp.options.rvbd.trpy.src.portSrc SH Inner PortUnsigned integer (16 bits)1.6.0 to 4.6.10

tcp.options.sackTCP SACK OptionBoolean1.0.0 to 2.2.17

tcp.options.sack.countTCP SACK CountUnsigned integer (8 bits)1.10.0 to 4.6.10

tcp.options.sack.dsackD-SACK SequenceLabel3.4.0 to 4.6.10

tcp.options.sack.dsack_leTCP D-SACK Left EdgeUnsigned integer (32 bits)3.4.0 to 4.6.10

tcp.options.sack.dsack_reTCP D-SACK Right EdgeUnsigned integer (32 bits)3.4.0 to 4.6.10

tcp.options.sack_leTCP SACK Left EdgeUnsigned integer (32 bits)1.0.0 to 4.6.10

tcp.options.sack_permTCP SACK Permitted OptionBoolean1.0.0 to 2.2.17

tcp.options.sack_perm.absentThe SYN packet does not contain a SACK PERM optionLabel4.2.0 to 4.6.10

tcp.options.sack_perm.presentThe non-SYN packet does contain a SACK PERM optionLabel4.2.0 to 4.6.10

tcp.options.sack_reTCP SACK Right EdgeUnsigned integer (32 bits)1.0.0 to 4.6.10

tcp.options.scpsTCP SCPS Capabilities OptionBoolean1.2.0 to 2.2.17

tcp.options.scps.bindingConnection IDUnsigned integer (8 bits)1.2.0 to 4.6.10

tcp.options.scps.binding.dataBinding Space DataByte sequence2.0.0 to 4.6.10

tcp.options.scps.binding.idBinding Space (Community) IDUnsigned integer (8 bits)1.4.9 to 1.4.15, 1.6.2 to 4.6.10

tcp.options.scps.binding.lenExtended Capability LengthUnsigned integer (8 bits)1.4.9 to 1.4.15, 1.6.2 to 4.6.10

tcp.options.scps.vectorTCP SCPS Capabilities VectorUnsigned integer (8 bits)1.2.0 to 4.6.10

tcp.options.scpsflags.betsPartial Reliability Capable (BETS)Boolean1.2.0 to 4.6.10

tcp.options.scpsflags.compressLossless Header Compression (COMP)Boolean1.2.0 to 4.6.10

tcp.options.scpsflags.nltsNetwork Layer Timestamp (NLTS)Boolean1.2.0 to 4.6.10

tcp.options.scpsflags.reservedReservedUnsigned integer (8 bits)1.4.11 to 1.4.15, 1.6.5 to 4.6.10

tcp.options.scpsflags.reserved1Reserved Bit 1Boolean1.2.0 to 1.4.10, 1.6.0 to 1.6.4

tcp.options.scpsflags.reserved2Reserved Bit 2Boolean1.2.0 to 1.4.10, 1.6.0 to 1.6.4

tcp.options.scpsflags.reserved3Reserved Bit 3Boolean1.2.0 to 1.4.10, 1.6.0 to 1.6.4

tcp.options.scpsflags.snack1Short Form SNACK Capable (SNACK1)Boolean1.2.0 to 4.6.10

tcp.options.scpsflags.snack2Long Form SNACK Capable (SNACK2)Boolean1.2.0 to 4.6.10

tcp.options.snackTCP Selective Negative Acknowledgment OptionBoolean1.2.0 to 2.2.17

tcp.options.snack.leTCP SNACK Left EdgeUnsigned integer (16 bits)1.2.0 to 4.6.10

tcp.options.snack.offsetTCP SNACK OffsetUnsigned integer (16 bits)1.2.0 to 4.6.10

tcp.options.snack.reTCP SNACK Right EdgeUnsigned integer (16 bits)1.2.0 to 4.6.10

tcp.options.snack.sequenceSNACK SequenceLabel1.12.0 to 4.6.10

tcp.options.snack.sizeTCP SNACK SizeUnsigned integer (16 bits)1.2.0 to 4.6.10

tcp.options.tar.reservedTARR ReservedUnsigned integer (8 bits)4.0.0 to 4.6.10

tcp.options.tarr.rateTARR RateUnsigned integer (8 bits)4.0.0 to 4.6.10

tcp.options.tfoFast Open CookieLabel1.10.0 to 2.2.17

tcp.options.tfo.cookieFast Open CookieByte sequence1.10.0 to 4.6.10

tcp.options.tfo.requestFast Open Cookie RequestLabel1.10.0 to 4.6.10

tcp.options.time_stampTCP Time Stamp OptionBoolean1.0.0 to 1.4.15

tcp.options.timestamp.tsecrTimestamp echo replyUnsigned integer (32 bits)1.6.0 to 4.6.10

tcp.options.timestamp.tsvalTimestamp valueUnsigned integer (32 bits)1.6.0 to 4.6.10

tcp.options.timestamp.tsval.syncookie.ecnSYN Cookie ECNBoolean4.0.0 to 4.6.10

tcp.options.timestamp.tsval.syncookie.sackSYN Cookie SACKBoolean4.0.0 to 4.6.10

tcp.options.timestamp.tsval.syncookie.timestampSYN Cookie TimestampUnsigned integer (32 bits)4.0.0 to 4.6.10

tcp.options.timestamp.tsval.syncookie.wscaleSYN Cookie WScaleUnsigned integer (8 bits)4.0.0 to 4.6.10

tcp.options.typeTypeUnsigned integer (8 bits)1.10.1 to 2.2.17

tcp.options.type.classClassUnsigned integer (8 bits)1.10.1 to 2.2.17

tcp.options.type.copyCopy on fragmentationBoolean1.10.1 to 2.2.17

tcp.options.type.numberNumberUnsigned integer (8 bits)1.10.1 to 2.2.17

tcp.options.unknown.payloadPayloadByte sequence2.6.0 to 4.6.10

tcp.options.user_toTCP User TimeoutBoolean1.6.0 to 2.2.17

tcp.options.user_to_granularityGranularityBoolean1.6.0 to 4.6.10

tcp.options.user_to_valUser TimeoutUnsigned integer (16 bits)1.6.0 to 4.6.10

tcp.options.wscaleTCP Window Scale OptionBoolean1.0.0 to 1.4.15

tcp.options.wscale.multiplierMultiplierUnsigned integer (16 bits)1.6.0 to 4.6.10

tcp.options.wscale.shiftShift countUnsigned integer (8 bits)1.6.0 to 4.6.10

tcp.options.wscale.shift.invalidWindow scale shift exceeds 14Label2.0.0 to 4.6.10

tcp.options.wscale_valTCP Windows Scale Option ValueUnsigned integer (8 bits)1.0.0 to 1.4.15

tcp.payloadTCP payloadByte sequence2.4.0 to 4.6.10

tcp.pdu.last_frameLast frame of this PDUFrame number1.0.0 to 4.6.10

tcp.pdu.sizePDU SizeUnsigned integer (32 bits)1.0.0 to 4.6.10

tcp.pdu.timeTime until the last segment of this PDUTime offset1.0.0 to 4.6.10

tcp.portSource or Destination PortUnsigned integer (16 bits)1.0.0 to 4.6.10

tcp.proc.dstcmdDestination process nameCharacter string1.2.0 to 4.6.10

tcp.proc.dstpidDestination process IDUnsigned integer (32 bits)1.2.0 to 4.6.10

tcp.proc.dstuidDestination process user IDUnsigned integer (32 bits)1.2.0 to 4.6.10

tcp.proc.dstunameDestination process user nameCharacter string1.2.0 to 4.6.10

tcp.proc.srccmdSource process nameCharacter string1.2.0 to 4.6.10

tcp.proc.srcpidSource process IDUnsigned integer (32 bits)1.2.0 to 4.6.10

tcp.proc.srcuidSource process user IDUnsigned integer (32 bits)1.2.0 to 4.6.10

tcp.proc.srcunameSource process user nameCharacter string1.2.0 to 4.6.10

tcp.reassembled.dataReassembled TCP DataByte sequence1.10.0 to 4.6.10

tcp.reassembled.lengthReassembled TCP lengthUnsigned integer (32 bits)1.4.0 to 4.6.10

tcp.reassembled_inReassembled PDU in frameFrame number1.0.0 to 4.6.10

tcp.reset_causeReset causeCharacter string2.0.0 to 4.6.10

tcp.segmentTCP SegmentFrame number1.0.0 to 4.6.10

tcp.segment.countSegment countUnsigned integer (32 bits)1.6.0 to 4.6.10

tcp.segment.errorReassembling errorFrame number1.0.0 to 4.6.10

tcp.segment.multipletailsMultiple tail segments foundBoolean1.0.0 to 4.6.10

tcp.segment.overlapSegment overlapBoolean1.0.0 to 4.6.10

tcp.segment.overlap.conflictConflicting data in segment overlapBoolean1.0.0 to 4.6.10

tcp.segment.toolongfragmentSegment too longBoolean1.0.0 to 4.6.10

tcp.segment_dataTCP segment dataByte sequence1.10.0 to 4.6.10

tcp.segmentsReassembled TCP SegmentsLabel1.0.0 to 4.6.10

tcp.seqSequence NumberUnsigned integer (32 bits)1.0.0 to 4.6.10

tcp.seq_rawSequence Number (raw)Unsigned integer (32 bits)3.2.0 to 4.6.10

tcp.short_segmentShort segmentLabel1.12.0 to 4.6.10

tcp.srcportSource PortUnsigned integer (16 bits)1.0.0 to 4.6.10

tcp.streamStream indexUnsigned integer (32 bits)1.2.0 to 4.6.10

tcp.stream.client.contiguity_countClient Contiguous StreamsUnsigned integer (32 bits)4.6.0 to 4.6.10

tcp.stream.pnumStream Packet NumberUnsigned integer (32 bits)4.4.0 to 4.6.10

tcp.stream.server.contiguity_countServer Contiguous StreamsUnsigned integer (32 bits)4.6.0 to 4.6.10

tcp.suboption_malformedsuboption would go past end of optionLabel2.0.0 to 4.6.10

tcp.syncookie.hashSYN Cookie hashUnsigned integer (24 bits)4.0.0 to 4.6.10

tcp.syncookie.mssSYN Cookie Maximum Segment SizeUnsigned integer (8 bits)4.0.0 to 4.6.10

tcp.syncookie.timeSYN Cookie TimeUnsigned integer (8 bits)4.0.0 to 4.6.10

tcp.time_deltaTime since previous frame in this TCP streamTime offset1.0.0 to 4.6.10

tcp.time_relativeTime since first frame in this TCP streamTime offset1.0.0 to 4.6.10

tcp.urgent_pointerUrgent PointerUnsigned integer (16 bits)1.0.0 to 4.6.10

tcp.urgent_pointer.non_zeroThe urgent pointer field is nonzero while the URG flag is not setLabel1.12.0 to 4.6.10

tcp.window_sizeCalculated window sizeUnsigned integer (32 bits)1.0.0 to 4.6.10

tcp.window_size_scalefactorWindow size scaling factorSigned integer (32 bits)1.6.0 to 4.6.10

tcp.window_size_valueWindowUnsigned integer (16 bits)1.6.0 to 4.6.10

Find out more about the new WCA certification

## ip / Overview

Wireshark • Go Deep | Display Filter Reference: Internet Protocol Version 4

## ip / Display Filter Reference: Internet Protocol Version 4

Protocol field name: ip

Versions: 1.0.0 to 4.6.10

Back to Display Filter Reference

 Field name
 Description
 Type
 Versions

ip.addrSource or Destination AddressIPv4 address1.0.0 to 4.6.10

ip.bogus_header_lengthBogus IP header lengthLabel3.0.0 to 4.6.10

ip.bogus_ip_lengthBogus IP lengthLabel1.12.0 to 4.6.10

ip.bogus_ip_versionBogus IP versionLabel2.0.0 to 4.6.10

ip.checksumHeader ChecksumUnsigned integer (16 bits)1.0.0 to 4.6.10

ip.checksum.statusHeader checksum statusUnsigned integer (8 bits)2.2.0 to 4.6.10

ip.checksum_badBadBoolean1.0.0 to 2.0.16

ip.checksum_bad.expertBad checksumLabel1.12.0 to 4.6.10

ip.checksum_calculatedCalculated ChecksumUnsigned integer (16 bits)1.12.0 to 4.6.10

ip.checksum_goodGoodBoolean1.0.0 to 2.0.16

ip.cipso.categoriesCategoriesCharacter string2.0.0 to 4.6.10

ip.cipso.doiDOIUnsigned integer (32 bits)2.0.0 to 4.6.10

ip.cipso.malformedMalformed CIPSO tagLabel2.0.0 to 4.6.10

ip.cipso.sensitivity_levelSensitivity LevelUnsigned integer (8 bits)2.0.0 to 4.6.10

ip.cipso.tag_dataTag dataByte sequence2.0.0 to 4.6.10

ip.cipso.tag_typeTag TypeUnsigned integer (8 bits)2.0.0 to 4.6.10

ip.cur_rtCurrent RouteIPv4 address1.8.0 to 4.6.10

ip.cur_rt_hostCurrent Route HostCharacter string1.8.0 to 4.6.10

ip.dsfieldDifferentiated Services FieldUnsigned integer (8 bits)1.0.0 to 4.6.10

ip.dsfield.ceECN-CEUnsigned integer (8 bits)1.0.0 to 1.4.15

ip.dsfield.dscpDifferentiated Services CodepointUnsigned integer (8 bits)1.0.0 to 4.6.10

ip.dsfield.ecnExplicit Congestion NotificationUnsigned integer (8 bits)1.6.0 to 4.6.10

ip.dsfield.ectECN-Capable Transport (ECT)Unsigned integer (8 bits)1.0.0 to 1.4.15

ip.dstDestination AddressIPv4 address1.0.0 to 4.6.10

ip.dst_hostDestination HostCharacter string1.0.0 to 4.6.10

ip.empty_rtEmpty RouteIPv4 address1.8.0 to 4.6.10

ip.empty_rt_hostEmpty Route HostCharacter string1.8.0 to 4.6.10

ip.evil_packetPacket has evil intentLabel1.12.0 to 4.6.10

ip.flagsFlagsUnsigned integer (8 bits)1.0.0 to 4.6.10

ip.flags.dfDon't fragmentBoolean1.0.0 to 4.6.10

ip.flags.mfMore fragmentsBoolean1.0.0 to 4.6.10

ip.flags.rbReserved bitBoolean1.0.0 to 4.6.10

ip.flags.sfSecurity flagBoolean1.4.0 to 4.6.10

ip.frag_offsetFragment OffsetUnsigned integer (16 bits)1.0.0 to 4.6.10

ip.fragmentIPv4 FragmentFrame number1.0.0 to 4.6.10

ip.fragment.countFragment countUnsigned integer (32 bits)1.6.0 to 4.6.10

ip.fragment.errorDefragmentation errorFrame number1.0.0 to 4.6.10

ip.fragment.multipletailsMultiple tail fragments foundBoolean1.0.0 to 4.6.10

ip.fragment.overlapFragment overlapBoolean1.0.0 to 4.6.10

ip.fragment.overlap.conflictConflicting data in fragment overlapBoolean1.0.0 to 4.6.10

ip.fragment.toolongfragmentFragment too longBoolean1.0.0 to 4.6.10

ip.fragmentsIPv4 FragmentsByte sequence1.0.0 to 4.6.10

ip.geoip.asnumSource or Destination GeoIP AS NumberUnsigned integer (32 bits)1.2.1 to 4.6.10

ip.geoip.citySource or Destination GeoIP CityCharacter string1.2.1 to 4.6.10

ip.geoip.countrySource or Destination GeoIP CountryCharacter string1.2.1 to 4.6.10

ip.geoip.country_isoSource or Destination GeoIP ISO Two Letter Country CodeCharacter string2.6.0 to 4.6.10

ip.geoip.dst_asnumDestination GeoIP AS NumberUnsigned integer (32 bits)1.2.1 to 4.6.10

ip.geoip.dst_cityDestination GeoIP CityCharacter string1.2.1 to 4.6.10

ip.geoip.dst_countryDestination GeoIP CountryCharacter string1.2.1 to 4.6.10

ip.geoip.dst_country_isoDestination GeoIP ISO Two Letter Country CodeCharacter string2.6.0 to 4.6.10

ip.geoip.dst_ispDestination GeoIP ISPCharacter string1.2.1 to 2.4.16

ip.geoip.dst_latDestination GeoIP LatitudeFloating point (double-precision)1.2.1 to 4.6.10

ip.geoip.dst_lonDestination GeoIP LongitudeFloating point (double-precision)1.2.1 to 4.6.10

ip.geoip.dst_orgDestination GeoIP AS OrganizationCharacter string1.2.1 to 4.6.10

ip.geoip.dst_summaryDestination GeoIPCharacter string2.6.0 to 4.6.10

ip.geoip.ispSource or Destination GeoIP ISPCharacter string1.2.1 to 2.4.16

ip.geoip.latSource or Destination GeoIP LatitudeFloating point (double-precision)1.2.1 to 4.6.10

ip.geoip.lonSource or Destination GeoIP LongitudeFloating point (double-precision)1.2.1 to 4.6.10

ip.geoip.orgSource or Destination GeoIP AS OrganizationCharacter string1.2.1 to 4.6.10

ip.geoip.src_asnumSource GeoIP AS NumberUnsigned integer (32 bits)1.2.1 to 4.6.10

ip.geoip.src_citySource GeoIP CityCharacter string1.2.1 to 4.6.10

ip.geoip.src_countrySource GeoIP CountryCharacter string1.2.1 to 4.6.10

ip.geoip.src_country_isoSource GeoIP ISO Two Letter Country CodeCharacter string2.6.0 to 4.6.10

ip.geoip.src_ispSource GeoIP ISPCharacter string1.2.1 to 2.4.16

ip.geoip.src_latSource GeoIP LatitudeFloating point (double-precision)1.2.1 to 4.6.10

ip.geoip.src_lonSource GeoIP LongitudeFloating point (double-precision)1.2.1 to 4.6.10

ip.geoip.src_orgSource GeoIP AS OrganizationCharacter string1.2.1 to 4.6.10

ip.geoip.src_summarySource GeoIPCharacter string2.6.0 to 4.6.10

ip.hdr_lenHeader LengthUnsigned integer (8 bits)1.0.0 to 4.6.10

ip.hostSource or Destination HostCharacter string1.0.0 to 4.6.10

ip.idIdentificationUnsigned integer (16 bits)1.0.0 to 4.6.10

ip.lenTotal LengthUnsigned integer (16 bits)1.0.0 to 4.6.10

ip.nop4 NOP in a row - a router may have removed some optionsLabel1.12.0 to 4.6.10

ip.opt.addrIP AddressIPv4 address1.8.0 to 4.6.10

ip.opt.dataDataByte sequence4.6.0 to 4.6.10

ip.opt.deprecatedOption type is deprecatedLabel4.4.0 to 4.6.10

ip.opt.dsr.cilium.service_ipService IPv4IPv4 address4.6.0 to 4.6.10

ip.opt.dsr.cilium.service_portService PortUnsigned integer (16 bits)4.6.0 to 4.6.10

ip.opt.ext_sec_add_sec_infoAdditional Security InfoByte sequence1.8.0 to 4.6.10

ip.opt.ext_sec_add_sec_info_format_codeAdditional Security Info Format CodeUnsigned integer (8 bits)1.8.0 to 4.6.10

ip.opt.flagFlagUnsigned integer (8 bits)2.0.0 to 4.6.10

ip.opt.fti_1_last_byteField Termination Indicator set to 1 for last byte of optionLabel4.6.0 to 4.6.10

ip.opt.id_numberID NumberUnsigned integer (16 bits)1.8.0 to 4.6.10

ip.opt.lenLengthUnsigned integer (8 bits)1.8.0 to 4.6.10

ip.opt.len.extra_foundExtraneous data in optionLabel4.6.0 to 4.6.10

ip.opt.len.invalidInvalid length for optionLabel1.12.0 to 4.6.10

ip.opt.mtuMTUUnsigned integer (16 bits)1.8.0 to 4.6.10

ip.opt.ohcOutbound Hop CountUnsigned integer (16 bits)1.8.0 to 4.6.10

ip.opt.originatorOriginator IP AddressIPv4 address1.8.0 to 4.6.10

ip.opt.overflowOverflowUnsigned integer (8 bits)2.0.0 to 4.6.10

ip.opt.paddingPaddingByte sequence1.8.0 to 4.6.10

ip.opt.ptrPointerUnsigned integer (8 bits)1.8.0 to 4.6.10

ip.opt.ptr.before_addressPointer points before first addressLabel1.12.0 to 4.6.10

ip.opt.ptr.middle_addressPointer points to middle of addressLabel1.12.0 to 4.6.10

ip.opt.qs_funcFunctionUnsigned integer (8 bits)1.8.0 to 4.6.10

ip.opt.qs_nonceQS NonceUnsigned integer (32 bits)1.8.0 to 4.6.10

ip.opt.qs_rateRateUnsigned integer (8 bits)1.8.0 to 4.6.10

ip.opt.qs_reservedReservedUnsigned integer (32 bits)1.8.0 to 4.6.10

ip.opt.qs_ttlQS TTLUnsigned integer (8 bits)1.8.0 to 4.6.10

ip.opt.qs_ttl_diffTTL DiffUnsigned integer (8 bits)1.8.0 to 4.6.10

ip.opt.qs_unusedNot UsedUnsigned integer (8 bits)1.8.0 to 4.6.10

ip.opt.raRouter AlertUnsigned integer (16 bits)1.8.0 to 4.6.10

ip.opt.rhcReturn Hop CountUnsigned integer (16 bits)1.8.0 to 4.6.10

ip.opt.sec_clClassification LevelUnsigned integer (8 bits)1.8.0 to 4.6.10

ip.opt.sec_prot_auth_doeDOEBoolean1.8.0 to 4.6.10

ip.opt.sec_prot_auth_flagsProtection Authority FlagsUnsigned integer (8 bits)1.8.0 to 4.6.10

ip.opt.sec_prot_auth_ftiField Termination IndicatorBoolean1.8.0 to 4.6.10

ip.opt.sec_prot_auth_genserGENSERBoolean1.8.0 to 4.6.10

ip.opt.sec_prot_auth_nsaNSABoolean1.8.0 to 4.6.10

ip.opt.sec_prot_auth_sciSCIBoolean1.8.0 to 4.6.10

ip.opt.sec_prot_auth_siop_esiSIOP-ESIBoolean1.8.0 to 4.6.10

ip.opt.sec_prot_auth_unassignedUnassignedUnsigned integer (8 bits)1.8.0 to 4.6.10

ip.opt.sec_rfc791_compCompartmentsUnsigned integer (16 bits)1.8.0 to 4.6.10

ip.opt.sec_rfc791_hrHandling RestrictionsCharacter string1.8.0 to 4.6.10

ip.opt.sec_rfc791_secSecurityUnsigned integer (16 bits)1.8.0 to 4.6.10

ip.opt.sec_rfc791_tccTransmission Control CodeCharacter string1.8.0 to 4.6.10

ip.opt.sidStream IdentifierUnsigned integer (16 bits)1.8.0 to 4.6.10

ip.opt.time_stampTime stampUnsigned integer (32 bits)2.0.0 to 4.6.10

ip.opt.time_stamp_addrAddressIPv4 address2.0.0 to 4.6.10

ip.opt.typeTypeUnsigned integer (8 bits)1.8.0 to 4.6.10

ip.opt.type.classClassUnsigned integer (8 bits)1.8.0 to 4.6.10

ip.opt.type.copyCopy on fragmentationBoolean1.8.0 to 4.6.10

ip.opt.type.numberNumberUnsigned integer (8 bits)1.8.0 to 4.6.10

ip.protoProtocolUnsigned integer (8 bits)1.0.0 to 4.6.10

ip.reassembled.dataReassembled IPv4 dataByte sequence1.10.0 to 4.6.10

ip.reassembled.lengthReassembled IPv4 lengthUnsigned integer (32 bits)1.4.0 to 4.6.10

ip.reassembled_inReassembled IPv4 in frameFrame number1.0.0 to 4.6.10

ip.rec_rtRecorded RouteIPv4 address1.8.0 to 4.6.10

ip.rec_rt_hostRecorded Route HostCharacter string1.8.0 to 4.6.10

ip.srcSource AddressIPv4 address1.0.0 to 4.6.10

ip.src_hostSource HostCharacter string1.0.0 to 4.6.10

ip.src_rtSource RouteIPv4 address1.8.0 to 4.6.10

ip.src_rt_hostSource Route HostCharacter string1.8.0 to 4.6.10

ip.streamStream indexUnsigned integer (32 bits)4.4.0 to 4.6.10

ip.subopt_too_longSuboption would go past end of optionLabel1.12.0 to 4.6.10

ip.tosType of ServiceUnsigned integer (8 bits)1.0.0 to 4.6.10

ip.tos.costCostBoolean1.0.0 to 4.6.10

ip.tos.delayDelayBoolean1.0.0 to 4.6.10

ip.tos.precedencePrecedenceUnsigned integer (8 bits)1.0.0 to 4.6.10

ip.tos.reliabilityReliabilityBoolean1.0.0 to 4.6.10

ip.tos.throughputThroughputBoolean1.0.0 to 4.6.10

ip.ttlTime to LiveUnsigned integer (8 bits)1.0.0 to 4.6.10

ip.ttl.lncbTime To LiveLabel1.12.0 to 4.6.10

ip.ttl.too_smallTime To Live too smallLabel1.12.0 to 4.6.10

ip.versionVersionUnsigned integer (8 bits)1.0.0 to 4.6.10

Find out more about the new WCA certification

## udp / Overview

Wireshark • Go Deep | Display Filter Reference: User Datagram Protocol

## udp / Display Filter Reference: User Datagram Protocol

Protocol field name: udp

Versions: 1.0.0 to 4.6.10

Back to Display Filter Reference

 Field name
 Description
 Type
 Versions

udp.checksumChecksumUnsigned integer (16 bits)1.0.0 to 4.6.10

udp.checksum.badBad checksumLabel2.0.0 to 4.6.10

udp.checksum.partialPartial (pseudo header) checksum (likely caused by "UDP checksum offload")Label4.2.0 to 4.6.10

udp.checksum.statusChecksum StatusUnsigned integer (8 bits)2.2.0 to 4.6.10

udp.checksum.zeroIllegal checksum value (0)Label1.12.0 to 4.6.10

udp.checksum_badBad ChecksumBoolean1.0.0 to 2.0.16

udp.checksum_bad.expertExpert InfoLabel1.12.0 to 1.12.13

udp.checksum_calculatedCalculated ChecksumUnsigned integer (16 bits)1.12.0 to 4.6.10

udp.checksum_coverage.expertExpert InfoLabel1.12.0 to 1.12.13

udp.checksum_goodGood ChecksumBoolean1.0.0 to 2.0.16

udp.dstportDestination PortUnsigned integer (16 bits)1.0.0 to 4.6.10

udp.lengthLengthUnsigned integer (16 bits)1.0.0 to 4.6.10

udp.length.badBad length valueLabel1.12.0 to 4.6.10

udp.length.bad_zeroLength is zero but payload < 65536Label2.0.0 to 4.6.10

udp.payloadPayloadByte sequence3.4.0 to 4.6.10

udp.pdu.sizePDU SizeUnsigned integer (32 bits)2.0.0 to 4.6.10

udp.portSource or Destination PortUnsigned integer (16 bits)1.0.0 to 4.6.10

udp.possible_traceroutePossible tracerouteLabel1.12.0 to 4.6.10

udp.proc.dstcmdDestination process nameCharacter string1.2.0 to 4.6.10

udp.proc.dstpidDestination process IDUnsigned integer (32 bits)1.2.0 to 4.6.10

udp.proc.dstuidDestination process user IDUnsigned integer (32 bits)1.2.0 to 4.6.10

udp.proc.dstunameDestination process user nameCharacter string1.2.0 to 4.6.10

udp.proc.srccmdSource process nameCharacter string1.2.0 to 4.6.10

udp.proc.srcpidSource process IDUnsigned integer (32 bits)1.2.0 to 4.6.10

udp.proc.srcuidSource process user IDUnsigned integer (32 bits)1.2.0 to 4.6.10

udp.proc.srcunameSource process user nameCharacter string1.2.0 to 4.6.10

udp.srcportSource PortUnsigned integer (16 bits)1.0.0 to 4.6.10

udp.streamStream indexUnsigned integer (32 bits)1.12.0 to 4.6.10

udp.stream.pnumStream Packet NumberUnsigned integer (32 bits)4.4.0 to 4.6.10

udp.time_deltaTime since previous frameTime offset3.0.0 to 4.6.10

udp.time_relativeTime since first frameTime offset3.0.0 to 4.6.10

udplite.checksum_coverage.badBad checksum coverage length valueLabel2.0.0 to 4.6.10

Find out more about the new WCA certification

## arp / Overview

Wireshark • Go Deep | Display Filter Reference: Address Resolution Protocol

## arp / Display Filter Reference: Address Resolution Protocol

Protocol field name: arp

Versions: 1.0.0 to 4.6.10

Back to Display Filter Reference

 Field name
 Description
 Type
 Versions

arp.dst.atm_num_e164Target ATM number (E.164)Character string1.0.0 to 4.6.10

arp.dst.atm_num_nsapTarget ATM number (NSAP)Byte sequence1.0.0 to 4.6.10

arp.dst.atm_subaddrTarget ATM subaddressByte sequence1.0.0 to 4.6.10

arp.dst.drarp_error_statusDRARP error statusUnsigned integer (16 bits)1.8.0 to 4.6.10

arp.dst.hlenTarget ATM number lengthUnsigned integer (8 bits)1.0.0 to 4.6.10

arp.dst.htypeTarget ATM number typeBoolean1.0.0 to 4.6.10

arp.dst.hwTarget hardware addressByte sequence1.0.0 to 4.6.10

arp.dst.hw_ax25Target AX.25 addressAX.25 address1.10.0 to 4.6.10

arp.dst.hw_macTarget MAC addressEthernet or other MAC address1.0.0 to 4.6.10

arp.dst.nonzero.probeTarget Hardware Address field SHOULD be set to all zeroes in an ARP Probe (RFC 5227)Label4.6.0 to 4.6.10

arp.dst.plnTarget protocol sizeUnsigned integer (8 bits)1.0.0 to 4.6.10

arp.dst.protoTarget protocol addressByte sequence1.0.0 to 4.6.10

arp.dst.proto_ipv4Target IP addressIPv4 address1.0.0 to 4.6.10

arp.dst.slenTarget ATM subaddress lengthUnsigned integer (8 bits)1.0.0 to 4.6.10

arp.dst.stypeTarget ATM subaddress typeBoolean1.0.0 to 4.6.10

arp.duplicate-address-detectedDuplicate IP address configuredLabel1.0.0 to 4.6.10

arp.duplicate-address-frameFrame showing earlier use of IP addressFrame number1.0.0 to 4.6.10

arp.hw.sizeHardware sizeUnsigned integer (8 bits)1.0.0 to 4.6.10

arp.hw.typeHardware typeUnsigned integer (16 bits)1.0.0 to 4.6.10

arp.isannouncementIs announcementBoolean3.2.0 to 4.6.10

arp.isgratuitousIs gratuitousBoolean1.2.0 to 4.6.10

arp.isprobeIs probeBoolean3.2.0 to 4.6.10

arp.opcodeOpcodeUnsigned integer (16 bits)1.0.0 to 4.6.10

arp.packet-storm-detectedARP packet storm detectedLabel1.0.0 to 4.6.10

arp.proto.sizeProtocol sizeUnsigned integer (8 bits)1.0.0 to 4.6.10

arp.proto.typeProtocol typeUnsigned integer (16 bits)1.0.0 to 4.6.10

arp.seconds-since-duplicate-address-frameSeconds since earlier frame seenUnsigned integer (32 bits)1.0.0 to 4.6.10

arp.src.atm_afiAFIUnsigned integer (8 bits)2.0.0 to 4.6.10

arp.src.atm_afi.unknownUnknown AFILabel2.0.0 to 4.6.10

arp.src.atm_data_country_codeData Country CodeUnsigned integer (16 bits)2.0.0 to 4.6.10

arp.src.atm_data_country_code_groupData Country Code (group)Unsigned integer (16 bits)2.0.0 to 4.6.10

arp.src.atm_e.164_isdnE.164 ISDNByte sequence2.0.0 to 4.6.10

arp.src.atm_e.164_isdn_groupE.164 ISDNByte sequence2.0.0 to 4.6.10

arp.src.atm_end_system_identifierEnd System IdentifierByte sequence2.0.0 to 4.6.10

arp.src.atm_high_order_dspHigh Order DSPByte sequence2.0.0 to 4.6.10

arp.src.atm_international_code_designatorInternational Code DesignatorUnsigned integer (16 bits)2.0.0 to 4.6.10

arp.src.atm_international_code_designator_groupInternational Code Designator (group)Unsigned integer (16 bits)2.0.0 to 4.6.10

arp.src.atm_num_e164Sender ATM number (E.164)Character string1.0.0 to 4.6.10

arp.src.atm_num_nsapSender ATM number (NSAP)Byte sequence1.0.0 to 4.6.10

arp.src.atm_rest_of_addressRest of addressByte sequence2.0.0 to 4.6.10

arp.src.atm_selectorSelectorUnsigned integer (8 bits)2.0.0 to 4.6.10

arp.src.atm_subaddrSender ATM subaddressByte sequence1.0.0 to 4.6.10

arp.src.hlenSender ATM number lengthUnsigned integer (8 bits)1.0.0 to 4.6.10

arp.src.htypeSender ATM number typeBoolean1.0.0 to 4.6.10

arp.src.hwSender hardware addressByte sequence1.0.0 to 4.6.10

arp.src.hw_ax25Sender AX.25 addressAX.25 address1.10.0 to 4.6.10

arp.src.hw_macSender MAC addressEthernet or other MAC address1.0.0 to 4.6.10

arp.src.plnSender protocol sizeUnsigned integer (8 bits)1.0.0 to 4.6.10

arp.src.protoSender protocol addressByte sequence1.0.0 to 4.6.10

arp.src.proto_ipv4Sender IP addressIPv4 address1.0.0 to 4.6.10

arp.src.slenSender ATM subaddress lengthUnsigned integer (8 bits)1.0.0 to 4.6.10

arp.src.stypeSender ATM subaddress typeBoolean1.0.0 to 4.6.10

Find out more about the new WCA certification

## icmp / Overview

Wireshark • Go Deep | Display Filter Reference: Internet Control Message Protocol

## icmp / Display Filter Reference: Internet Control Message Protocol

Protocol field name: icmp

Versions: 1.0.0 to 4.6.10

Back to Display Filter Reference

 Field name
 Description
 Type
 Versions

icmp.addr_entry_sizeAddress entry sizeUnsigned integer (8 bits)2.0.0 to 4.6.10

icmp.address_maskAddress MaskIPv4 address2.0.0 to 4.6.10

icmp.checksumChecksumUnsigned integer (16 bits)1.0.0 to 4.6.10

icmp.checksum.statusChecksum StatusUnsigned integer (8 bits)2.2.0 to 4.6.10

icmp.checksum_badBad checksumLabel1.0.0 to 2.0.16, 2.4.0 to 4.6.10

icmp.checksum_bad.expertExpert InfoLabel2.0.0 to 2.2.17

icmp.codeCodeUnsigned integer (8 bits)1.0.0 to 4.6.10

icmp.dataICMP DataByte sequence4.6.0 to 4.6.10

icmp.data_timeTimestamp from icmp dataDate and time1.8.0 to 4.6.10

icmp.data_time_relativeTimestamp from icmp data (relative)Time offset1.8.0 to 4.6.10

icmp.extICMP ExtensionsLabel1.8.0 to 4.6.10

icmp.ext.checksumChecksumUnsigned integer (16 bits)1.8.0 to 4.6.10

icmp.ext.checksum.statusChecksum StatusUnsigned integer (8 bits)2.2.0 to 4.6.10

icmp.ext.checksum_badBad checksumLabel1.8.0 to 2.0.16, 2.4.0 to 4.6.10

icmp.ext.classClassUnsigned integer (8 bits)1.8.0 to 4.6.10

icmp.ext.ctypeC-TypeUnsigned integer (8 bits)1.8.0 to 4.6.10

icmp.ext.dataDataByte sequence2.0.0 to 4.6.10

icmp.ext.echo.req.localLocal bitBoolean3.0.0 to 4.6.10

icmp.ext.echo.req.resReservedUnsigned integer (8 bits)3.0.0 to 4.6.10

icmp.ext.echo.rsp.activeActive bitBoolean3.0.0 to 4.6.10

icmp.ext.echo.rsp.ipv4IPv4 bitBoolean3.0.0 to 4.6.10

icmp.ext.echo.rsp.ipv6IPv6 bitBoolean3.0.0 to 4.6.10

icmp.ext.echo.rsp.resReservedUnsigned integer (8 bits)3.0.0 to 4.6.10

icmp.ext.echo.rsp.stateStateUnsigned integer (8 bits)3.0.0 to 4.6.10

icmp.ext.echo.seqSequence NumberUnsigned integer (8 bits)3.0.0 to 4.6.10

icmp.ext.lengthLengthUnsigned integer (16 bits)1.8.0 to 4.6.10

icmp.ext.obj.len.invalidInvalid ICMP extension object lengthLabel4.6.10

icmp.ext.obj.len.truncatedTruncated ICMP extension objectLabel4.6.10

icmp.ext.object.length.invalidInvalid extension object lengthLabel4.4.20

icmp.ext.resReservedUnsigned integer (16 bits)1.8.0 to 4.6.10

icmp.ext.versionVersionUnsigned integer (8 bits)1.8.0 to 4.6.10

icmp.identIdentifier (BE)Unsigned integer (16 bits)1.0.0 to 4.6.10

icmp.ident_leIdentifier (LE)Unsigned integer (16 bits)3.6.0 to 4.6.10

icmp.int_ident.addr_lengthAddress LengthUnsigned integer (8 bits)3.0.0 to 4.6.10

icmp.int_ident.addressAddressByte sequence3.0.0 to 4.6.10

icmp.int_ident.afiAddress Family IdentifierUnsigned integer (16 bits)3.0.0 to 4.6.10

icmp.int_ident.indexInterface IndexUnsigned integer (32 bits)3.0.0 to 4.6.10

icmp.int_ident.ipv4AddressIPv4 address3.0.0 to 4.6.10

icmp.int_ident.ipv6AddressIPv6 address3.0.0 to 4.6.10

icmp.int_ident.nameNameCharacter string3.0.0 to 4.6.10

icmp.int_ident.reservedReservedByte sequence3.0.0 to 4.6.10

icmp.int_info.afiAddress Family IdentifierUnsigned integer (16 bits)1.8.0 to 4.6.10

icmp.int_info.ifindexifIndexBoolean1.8.0 to 4.6.10

icmp.int_info.indexInterface IndexUnsigned integer (32 bits)2.0.0 to 4.6.10

icmp.int_info.ipSourceIPv4 address1.8.0

icmp.int_info.ipaddrIP AddressBoolean1.8.0 to 4.6.10

icmp.int_info.ipunknownSourceByte sequence2.0.0 to 4.6.10

icmp.int_info.ipv4SourceIPv4 address1.8.1 to 4.6.10

icmp.int_info.ipv6SourceIPv6 address1.8.1 to 4.6.10

icmp.int_info.mtuMaximum Transmission UnitUnsigned integer (32 bits)1.8.0 to 4.6.10

icmp.int_info.mtu_presentMTUBoolean3.6.0 to 4.6.10

icmp.int_info.nameNameCharacter string1.8.0 to 4.6.10

icmp.int_info.name_lengthName LengthUnsigned integer (8 bits)2.0.0 to 4.6.10

icmp.int_info.name_presentInterface NameBoolean2.2.0 to 4.6.10

icmp.int_info.reservedReservedUnsigned integer (8 bits)1.8.0 to 4.6.10

icmp.int_info.roleInterface RoleUnsigned integer (8 bits)1.8.0 to 4.6.10

icmp.lengthLengthUnsigned integer (8 bits)1.8.0 to 4.6.10

icmp.length.original_datagramLength of original datagramUnsigned integer (8 bits)2.0.0 to 4.6.10

icmp.lifetimeLifetimeUnsigned integer (16 bits)2.0.0 to 4.6.10

icmp.mip.bBusyBoolean1.0.0 to 4.6.10

icmp.mip.challengeChallengeByte sequence1.0.0 to 4.6.10

icmp.mip.coaCare-Of-AddressIPv4 address1.0.0 to 4.6.10

icmp.mip.contentContentByte sequence2.0.0 to 4.6.10

icmp.mip.fForeign AgentBoolean1.0.0 to 4.6.10

icmp.mip.flagsFlagsUnsigned integer (16 bits)1.0.0 to 4.6.10

icmp.mip.gGREBoolean1.0.0 to 4.6.10

icmp.mip.hHome AgentBoolean1.0.0 to 4.6.10

icmp.mip.lengthLengthUnsigned integer (8 bits)1.0.0 to 4.6.10

icmp.mip.lifeRegistration LifetimeUnsigned integer (16 bits)1.0.0 to 4.6.10

icmp.mip.mMinimal EncapsulationBoolean1.0.0 to 4.6.10

icmp.mip.prefixlengthPrefix LengthUnsigned integer (8 bits)1.0.0 to 4.6.10

icmp.mip.rRegistration RequiredBoolean1.0.0 to 4.6.10

icmp.mip.reservedReservedUnsigned integer (16 bits)1.0.0 to 4.6.10

icmp.mip.rtReverse tunnelingBoolean1.0.0 to 4.6.10

icmp.mip.seqSequence NumberUnsigned integer (16 bits)1.0.0 to 4.6.10

icmp.mip.typeExtension TypeUnsigned integer (8 bits)1.0.0 to 4.6.10

icmp.mip.uUDP tunnelingBoolean1.0.0 to 4.6.10

icmp.mip.vVJ CompBoolean1.0.0 to 4.6.10

icmp.mip.xRevocation supportBoolean1.0.0 to 4.6.10

icmp.mplsICMP Extensions for MPLSLabel1.0.0 to 1.6.16

icmp.mpls.checksumChecksumUnsigned integer (16 bits)1.0.0 to 1.6.16

icmp.mpls.checksum_badBad ChecksumBoolean1.0.0 to 1.6.16

icmp.mpls.classClassUnsigned integer (8 bits)1.0.0 to 1.6.16

icmp.mpls.ctypeC-TypeUnsigned integer (8 bits)1.0.0 to 1.6.16

icmp.mpls.dataDataByte sequence2.0.0 to 4.6.10

icmp.mpls.expExperimentalUnsigned integer (24 bits)1.0.0 to 4.6.10

icmp.mpls.labelLabelUnsigned integer (24 bits)1.0.0 to 4.6.10

icmp.mpls.lengthLengthUnsigned integer (16 bits)1.0.0 to 1.6.16

icmp.mpls.resReservedUnsigned integer (16 bits)1.0.0 to 1.6.16

icmp.mpls.sStack bitBoolean1.0.0 to 4.6.10

icmp.mpls.ttlTime to liveUnsigned integer (8 bits)1.0.0 to 4.6.10

icmp.mpls.versionVersionUnsigned integer (8 bits)1.0.0 to 1.6.16

icmp.mtuMTU of next hopUnsigned integer (16 bits)1.0.0 to 4.6.10

icmp.nested_errorICMP error message nested inside an ICMP error messageLabel4.4.20, 4.6.10

icmp.no_respNo response seenLabel1.12.0 to 4.6.10

icmp.num_addrsNumber of addressesUnsigned integer (8 bits)2.0.0 to 4.6.10

icmp.originate_timestampOriginate TimestampUnsigned integer (32 bits)2.0.0 to 4.6.10

icmp.pointerPointerUnsigned integer (32 bits)2.0.0 to 4.6.10

icmp.pref_levelPreference levelSigned integer (32 bits)2.0.0 to 4.6.10

icmp.receive_timestampReceive TimestampUnsigned integer (32 bits)2.0.0 to 4.6.10

icmp.redir_gwGateway AddressIPv4 address1.0.0 to 4.6.10

icmp.reservedReservedByte sequence2.0.0 to 4.6.10

icmp.resp_inResponse frameFrame number1.6.0 to 4.6.10

icmp.resp_not_foundResponse not foundLabel1.12.0 to 4.6.10

icmp.resp_toRequest frameFrame number1.6.0 to 4.6.10

icmp.resptimeResponse timeFloating point (double-precision)1.6.0 to 4.6.10

icmp.router_addressRouter addressIPv4 address2.0.0 to 4.6.10

icmp.seqSequence Number (BE)Unsigned integer (16 bits)1.0.0 to 4.6.10

icmp.seq_leSequence Number (LE)Unsigned integer (16 bits)1.4.0 to 4.6.10

icmp.transmit_timestampTransmit TimestampUnsigned integer (32 bits)2.0.0 to 4.6.10

icmp.typeTypeUnsigned integer (8 bits)1.0.0 to 4.6.10

icmp.type.deprecatedType is deprecatedLabel4.4.0 to 4.6.10

icmp.type.errorType indicates an errorLabel4.6.0 to 4.6.10

icmp.unusedUnusedByte sequence2.0.0 to 4.6.10

Find out more about the new WCA certification
