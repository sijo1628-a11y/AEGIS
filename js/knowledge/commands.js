/**
 * commands.js — same schema as cybersecurity.js. Starter set covering
 * CMD / PowerShell / Linux basics. Extend with more Kali/pentest
 * tooling, PowerShell cmdlets, and Linux admin commands as needed.
 */

const COMMANDS_KB = [
  {
    id: 'ping',
    keywords: ['ping command', 'how to ping'],
    title: 'ping',
    content: 'Sends ICMP echo requests to a host to test reachability and measure round-trip latency. Works the same on Windows, Linux, and macOS.',
    examples: ['ping 8.8.8.8', 'ping -c 4 example.com   (Linux, limit to 4 packets)']
  },
  {
    id: 'ipconfig-ifconfig',
    keywords: ['ipconfig', 'ifconfig', 'ip addr', 'show ip address'],
    title: 'View IP configuration',
    content: 'Windows uses ipconfig, older Linux uses ifconfig, and modern Linux uses the ip command.',
    examples: ['ipconfig /all        (Windows)', 'ip addr show          (Linux)', 'ifconfig               (older Linux/macOS)']
  },
  {
    id: 'nslookup-dig',
    keywords: ['nslookup', 'dig command', 'dns lookup command'],
    title: 'DNS lookup: nslookup / dig',
    content: 'nslookup (cross-platform, built into Windows) and dig (Linux/macOS, more detailed output) both query DNS records for a domain.',
    examples: ['nslookup example.com', 'dig example.com MX']
  },
  {
    id: 'netstat',
    keywords: ['netstat', 'show open ports', 'active connections command'],
    title: 'netstat',
    content: 'Lists active network connections and listening ports. On Linux, `ss` is the modern faster replacement.',
    examples: ['netstat -ano   (Windows, show PID)', 'ss -tulpn       (Linux, TCP/UDP listeners)']
  },
  {
    id: 'nmap',
    keywords: ['nmap', 'port scan command', 'network mapper'],
    title: 'nmap (basic usage)',
    content: 'nmap discovers hosts and open ports on a network. Only scan systems you own or are authorized to test.',
    examples: ['nmap -sV 192.168.1.0/24   (service/version scan of a subnet)', 'nmap -p 1-1000 target      (scan a port range)']
  },
  {
    id: 'grep',
    keywords: ['grep', 'search text linux', 'find string in file'],
    title: 'grep',
    content: 'Searches text for lines matching a pattern. Commonly piped from other commands.',
    examples: ['grep -i "error" log.txt   (case-insensitive)', 'grep -r "TODO" ./src        (recursive)']
  },
  {
    id: 'chmod',
    keywords: ['chmod', 'file permissions linux', 'change permissions'],
    title: 'chmod',
    content: 'Changes file/directory permissions on Linux. Permissions are read (4), write (2), execute (1) for owner/group/other.',
    examples: ['chmod 644 file.txt   (owner rw, group/other r)', 'chmod +x script.sh    (make executable)']
  },
  {
    id: 'powershell-get-process',
    keywords: ['get-process', 'powershell list processes', 'task list powershell'],
    title: 'PowerShell: Get-Process',
    content: 'Lists running processes on Windows, with CPU and memory usage. Pair with Stop-Process to kill one by name or ID.',
    examples: ['Get-Process', 'Get-Process | Sort-Object CPU -Descending | Select-Object -First 10']
  }
];

if (typeof module !== 'undefined' && module.exports) module.exports = COMMANDS_KB;
