/**
 * networking.js — same schema as cybersecurity.js. Starter set; extend
 * with OSI layers detail, TCP handshake, subnetting worked examples,
 * routing protocols, wireless standards, etc.
 */

const NETWORKING_KB = [
  {
    id: 'osi-model',
    keywords: ['osi model', 'osi layers', '7 layers'],
    title: 'OSI Model',
    content: 'The OSI model has 7 layers, bottom to top: Physical, Data Link, Network, Transport, Session, Presentation, Application. A common mnemonic is "Please Do Not Throw Sausage Pizza Away." Each layer only talks to the layers directly above and below it.',
    examples: []
  },
  {
    id: 'tcp-ip-model',
    keywords: ['tcp/ip model', 'tcp ip layers', 'internet protocol suite'],
    title: 'TCP/IP Model',
    content: 'The TCP/IP model condenses OSI into 4 layers: Network Access (Physical + Data Link), Internet (Network), Transport, and Application (Session + Presentation + Application). It is the model actually used to build the internet.',
    examples: []
  },
  {
    id: 'tcp-handshake',
    keywords: ['tcp handshake', 'three way handshake', 'syn syn-ack ack'],
    title: 'TCP Three-Way Handshake',
    content: 'TCP connections start with a three-way handshake: the client sends SYN, the server replies SYN-ACK, and the client responds ACK. This confirms both sides can send and receive before data transfer begins.',
    examples: []
  },
  {
    id: 'subnetting',
    keywords: ['subnetting', 'subnet mask', 'cidr', 'subnet'],
    title: 'Subnetting & CIDR',
    content: 'Subnetting divides a network into smaller segments using a subnet mask. CIDR notation (e.g. /24) states how many bits are the network portion. /24 = 255.255.255.0 = 256 addresses (254 usable). Fewer host bits mean fewer usable addresses but more subnets.',
    examples: ['192.168.1.0/24 -> 254 usable hosts', '192.168.1.0/26 -> 62 usable hosts']
  },
  {
    id: 'common-ports',
    keywords: ['common ports', 'port numbers', 'well known ports'],
    title: 'Common Ports',
    content: 'Frequently referenced ports: 20/21 FTP, 22 SSH, 23 Telnet, 25 SMTP, 53 DNS, 80 HTTP, 110 POP3, 143 IMAP, 443 HTTPS, 3389 RDP, 3306 MySQL, 5432 PostgreSQL.',
    examples: []
  },
  {
    id: 'dns',
    keywords: ['dns', 'domain name system', 'how does dns work'],
    title: 'DNS',
    content: 'DNS translates human-readable domain names into IP addresses. A lookup typically walks from a root server to a TLD server (e.g. .com) to the authoritative name server for the domain, with results cached along the way to speed up future queries.',
    examples: []
  },
  {
    id: 'nat',
    keywords: ['nat', 'network address translation'],
    title: 'NAT (Network Address Translation)',
    content: 'NAT lets multiple devices on a private network share a single public IP address by rewriting source/destination addresses on packets as they cross the router. It conserves public IPv4 addresses and adds a layer of obscurity, though it is not itself a security boundary.',
    examples: []
  }
];

if (typeof module !== 'undefined' && module.exports) module.exports = NETWORKING_KB;
