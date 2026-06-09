const QUIZ_DATA = [
  {
    id: 1, category: "Remote Access", type: "match",
    en: "Match the remote access authentication method with its correct description.",
    ko: "원격 접속 인증 방법을 올바른 설명과 연결하세요.",
    pairs: [
      { en: "Public key authentication", ko: "공개 키 인증", answer: 0 },
      { en: "Username/Password authentication", ko: "사용자 이름/암호 인증", answer: 1 }
    ],
    choices: [
      { en: "The client proves possession of the matching private key.", ko: "클라이언트가 일치하는 개인 키를 가지고 있음을 증명한다." },
      { en: "The user submits account credentials that the server verifies.", ko: "사용자가 계정 정보를 제출하고 서버가 이를 확인한다." }
    ],
    expEn: "Public-key login proves possession of a private key; password login verifies credentials stored by the server.",
    expKo: "공개 키 인증은 개인 키 보유 여부를 증명하고, 암호 인증은 서버가 사용자 계정 정보를 확인합니다.",
    tip: "Public ↔ Private key, Username ↔ Password로 짝을 기억하세요."
  },
  {
    id: 2, category: "Mobile Security", type: "multi", count: 2,
    en: "Which two operations can help prevent a mobile device from being tracked without permission?",
    ko: "모바일 장치가 허가 없이 위치 추적되는 것을 막는 데 도움이 되는 두 가지 조치는 무엇인가?",
    options: [
      ["Turn off the GPS when not in use.", "사용하지 않을 때 GPS를 끈다."],
      ["Use a VPN connection whenever possible.", "가능하면 VPN 연결을 사용한다."],
      ["Set the device to not store credentials.", "장치가 자격 증명을 저장하지 않도록 한다."],
      ["Connect only to known Wi-Fi networks.", "알려진 Wi-Fi 네트워크에만 연결한다."],
      ["Disable or remove apps that allow GPS connections.", "GPS 연결을 허용하는 앱을 비활성화하거나 삭제한다."]
    ], answer: [0, 4],
    expEn: "GPS supplies location data, and GPS-enabled apps can access or share it. Disabling both reduces unauthorized tracking.",
    expKo: "GPS 자체와 GPS에 접근하는 앱을 함께 제한해야 위치 정보가 무단으로 수집되거나 공유될 가능성이 줄어듭니다.",
    tip: "위치 추적 문제에서는 GPS와 GPS 앱을 한 세트로 떠올리세요."
  },
  {
    id: 3, category: "macOS", type: "single",
    en: "What tool is included in Mac OS X for backing up disks to image files and recovering disk images?",
    ko: "Mac OS X에서 디스크를 이미지 파일로 백업하고 디스크 이미지를 복구할 때 사용하는 도구는?",
    options: [["System Restore", "시스템 복원"], ["Disk Error-Checking", "디스크 오류 검사"], ["Deja Dup", "Deja Dup"], ["Disk Utility", "디스크 유틸리티"]],
    answer: [3],
    expEn: "Disk Utility can create, manage, and restore disk images in macOS.",
    expKo: "macOS의 Disk Utility는 디스크 이미지 생성, 관리, 복원 기능을 제공합니다.",
    tip: "Mac + Disk 작업 = Disk Utility."
  },
  {
    id: 4, category: "Mobile Security", type: "multi", count: 2,
    en: "What are two potential risks that could result from rooting or jailbreaking a mobile device?",
    ko: "모바일 장치를 루팅하거나 탈옥할 때 발생할 수 있는 잠재적 위험 두 가지는?",
    options: [
      ["Enabling app access to the root directory", "앱이 루트 디렉터리에 접근할 수 있게 됨"],
      ["Improving device performance", "장치 성능 향상"],
      ["Allowing extensive UI customization", "사용자 인터페이스를 폭넓게 변경 가능"],
      ["Enabling carrier-disabled features", "통신사가 막은 기능 활성화"],
      ["Not properly creating or maintaining sandboxing", "샌드박스가 제대로 생성·유지되지 않음"]
    ], answer: [0, 4],
    expEn: "Root access removes important restrictions, while weakened sandboxing lets apps affect data and areas outside their normal boundaries.",
    expKo: "루트 접근은 핵심 보안 제한을 없애고, 샌드박스 약화는 앱이 원래 범위를 넘어 다른 데이터에 영향을 주게 합니다.",
    tip: "탈옥 위험 = Root 개방 + Sandbox 붕괴."
  },
  {
    id: 5, category: "Linux", type: "single",
    en: "Refer to the Linux ls -l exhibit. Which entry in the output is a directory?",
    ko: "Linux의 ls -l 출력에서 디렉터리인 항목은 무엇인가?",
    options: [["action", "action"], ["meeting", "meeting"], ["notes", "notes"], ["project", "project"], ["steps", "steps"]],
    answer: [3],
    expEn: "In ls -l output, a directory is identified by a leading 'd' in its permission string. The exhibit marks project that way.",
    expKo: "ls -l 결과에서 권한 문자열의 첫 글자가 d이면 디렉터리입니다. 제시된 출력에서는 project가 해당합니다.",
    tip: "directory의 첫 글자 d를 찾으세요."
  },
  {
    id: 6, category: "Scripting", type: "match",
    en: "Match the scripting language with the correct script file name extension.",
    ko: "스크립팅 언어와 올바른 파일 확장자를 연결하세요.",
    pairs: [
      { en: "Windows Batch File", ko: "Windows 배치 파일", answer: 0 },
      { en: "PowerShell", ko: "PowerShell", answer: 1 },
      { en: "Linux Shell Script", ko: "Linux 셸 스크립트", answer: 2 },
      { en: "JavaScript", ko: "JavaScript", answer: 3 },
      { en: "Python", ko: "Python", answer: 4 }
    ],
    choices: [
      { en: ".bat", ko: ".bat" }, { en: ".ps1", ko: ".ps1" }, { en: ".sh", ko: ".sh" },
      { en: ".js", ko: ".js" }, { en: ".py", ko: ".py" }
    ],
    expEn: "Each scripting environment uses its conventional extension: .bat, .ps1, .sh, .js, and .py.",
    expKo: "각 스크립트 환경은 관례적인 확장자 .bat, .ps1, .sh, .js, .py를 사용합니다.",
    tip: "이름 앞부분을 소리 내면 쉽습니다: PowerShell=PS1, JavaScript=JS, Python=PY."
  },
  {
    id: 7, category: "Mobile Security", type: "multi", count: 2,
    en: "What two tasks should be done regularly to preserve the security and integrity of data and applications on mobile devices?",
    ko: "모바일 장치의 데이터와 앱 보안·무결성을 지키기 위해 정기적으로 해야 할 두 가지 작업은?",
    options: [
      ["Back up user data regularly.", "사용자 데이터를 정기적으로 백업한다."],
      ["Use airplane mode on open Wi-Fi.", "개방형 Wi-Fi에서 비행기 모드를 사용한다."],
      ["Keep the OS and applications updated.", "OS와 앱을 최신 상태로 유지한다."],
      ["Factory reset once a month.", "한 달에 한 번 공장 초기화한다."],
      ["Unmount all unused disk partitions.", "사용하지 않는 모든 파티션을 마운트 해제한다."]
    ], answer: [0, 2],
    expEn: "Backups preserve recoverability; updates patch security flaws and application bugs.",
    expKo: "백업은 데이터 복구 가능성을 보장하고, 업데이트는 보안 취약점과 앱 오류를 수정합니다.",
    tip: "데이터 보호의 기본 2개: Backup + Update."
  },
  {
    id: 8, category: "Mobile Devices", type: "multi", count: 3,
    en: "A mobile device is draining power faster than normal. What are three causes of quick battery drain?",
    ko: "모바일 장치의 배터리가 평소보다 빨리 소모된다. 원인 세 가지는?",
    options: [
      ["The display brightness is high.", "화면 밝기가 높다."],
      ["The device is connecting over a VPN.", "장치가 VPN으로 연결 중이다."],
      ["The device is roaming between cell towers.", "기지국 사이에서 로밍 중이다."],
      ["Airplane mode is turned on.", "비행기 모드가 켜져 있다."],
      ["An app is not compatible with the device.", "앱이 장치와 호환되지 않는다."],
      ["An app is using too many resources.", "앱이 너무 많은 자원을 사용한다."]
    ], answer: [0, 2, 5],
    expEn: "A bright display, repeated radio searches while roaming, and resource-heavy apps all consume substantial power.",
    expKo: "높은 화면 밝기, 로밍 중 반복되는 신호 탐색, 자원을 과도하게 쓰는 앱은 모두 전력 소비를 크게 늘립니다.",
    tip: "배터리 3대 소비처: 화면, 통신 신호, 과도한 앱."
  },
  {
    id: 9, category: "Windows Boot", type: "multi", count: 2,
    en: "A user sees 'BOOTMGR is missing' after POST on Windows 10. What are two possible solutions?",
    ko: "Windows 10에서 POST 후 'BOOTMGR is missing'이 표시된다. 가능한 해결책 두 가지는?",
    options: [
      ["Run bootrec /fixboot.", "bootrec /fixboot를 실행한다."],
      ["Restore BOOTMGR using Windows Recovery Environment.", "Windows 복구 환경에서 BOOTMGR을 복원한다."],
      ["Run virus removal software.", "바이러스 제거 프로그램을 실행한다."],
      ["Run chkdsk /F /R.", "chkdsk /F /R을 실행한다."],
      ["Use Last Known Good Configuration.", "마지막으로 성공한 구성을 사용한다."]
    ], answer: [0, 1],
    expEn: "The error directly concerns Windows Boot Manager, so repair the boot sector or restore BOOTMGR from recovery.",
    expKo: "오류 대상이 Windows Boot Manager이므로 부트 영역을 복구하거나 복구 환경에서 BOOTMGR을 복원해야 합니다.",
    tip: "BOOTMGR 오류에는 bootrec 또는 Recovery."
  },
  {
    id: 10, category: "Networking", type: "single",
    en: "A laptop uses DHCP at the office but cannot connect in a lab with no DHCP. How can a technician address this?",
    ko: "노트북은 사무실에서 DHCP로 연결되지만 DHCP가 없는 연구실에서는 연결되지 않는다. 해결 방법은?",
    options: [
      ["Modify the DNS server address.", "DNS 서버 주소를 변경한다."],
      ["Implement an Alternate Configuration IPv4 address.", "대체 구성 IPv4 주소를 설정한다."],
      ["Modify proxy settings.", "프록시 설정을 변경한다."],
      ["Install a second NIC.", "두 번째 NIC를 설치한다."]
    ], answer: [1],
    expEn: "Windows Alternate Configuration supplies a static IPv4 setup when DHCP is unavailable while retaining DHCP elsewhere.",
    expKo: "Windows의 대체 구성은 DHCP가 없을 때 정적 IPv4 설정을 사용하면서, 다른 장소에서는 DHCP를 계속 사용할 수 있게 합니다.",
    tip: "DHCP가 없는 두 번째 장소 = Alternate Configuration."
  },
  {
    id: 11, category: "Windows Troubleshooting", type: "multi", count: 2,
    en: "What are two possible solutions to a Windows computer that restarts continuously and never displays the desktop?",
    ko: "Windows 컴퓨터가 계속 재시작되고 바탕화면이 나타나지 않을 때 가능한 해결책 두 가지는?",
    options: [
      ["Run chkdsk /F /R from the recovery console.", "복구 콘솔에서 chkdsk /F /R을 실행한다."],
      ["Upgrade the processor.", "프로세서를 업그레이드한다."],
      ["Disable automatic restart in System and Security.", "시스템 및 보안에서 자동 재시작을 끈다."],
      ["Change the BIOS boot order.", "BIOS 부팅 순서를 변경한다."],
      ["Upgrade the video card.", "그래픽 카드를 업그레이드한다."]
    ], answer: [0, 2],
    expEn: "Disk corruption can cause boot loops, and disabling automatic restart exposes the stop error needed for diagnosis.",
    expKo: "디스크 손상은 재부팅 반복을 일으킬 수 있고, 자동 재시작을 끄면 원인을 알려 주는 중지 오류를 확인할 수 있습니다.",
    tip: "무한 재부팅 = Disk 검사 + Auto restart 끄기."
  },
  {
    id: 12, category: "Windows Files", type: "single",
    en: "Where are 32-bit program files located in a 64-bit version of Windows 10 Pro?",
    ko: "64비트 Windows 10 Pro에서 32비트 프로그램 파일은 어디에 저장되는가?",
    options: [["C:\\Program Files (x86)", "C:\\Program Files (x86)"], ["C:\\Users", "C:\\Users"], ["C:\\Windows\\System32", "C:\\Windows\\System32"], ["C:\\Program Files", "C:\\Program Files"]],
    answer: [0],
    expEn: "64-bit Windows separates applications: 64-bit apps use Program Files and 32-bit apps use Program Files (x86).",
    expKo: "64비트 Windows는 앱을 구분해 64비트는 Program Files, 32비트는 Program Files (x86)에 저장합니다.",
    tip: "x86은 32비트를 뜻합니다."
  },
  {
    id: 13, category: "PC Troubleshooting", type: "multi", count: 2,
    en: "A computer repeatedly locks without any error message. Which two conditions may be the cause?",
    ko: "컴퓨터가 오류 메시지 없이 반복적으로 멈춘다. 원인이 될 수 있는 두 가지 상황은?",
    options: [
      ["The computer has a virus.", "컴퓨터에 바이러스가 있다."],
      ["The index service is not running.", "인덱스 서비스가 실행되지 않는다."],
      ["The user breached security policy.", "사용자가 보안 정책을 위반했다."],
      ["The CPU needs to be upgraded.", "CPU 업그레이드가 필요하다."],
      ["UAC has been turned off.", "UAC가 꺼져 있다."]
    ], answer: [0, 3],
    expEn: "Malware can destabilize a system, and an inadequate processor can cause apparent lockups under workload.",
    expKo: "악성코드는 시스템을 불안정하게 만들고, 성능이 부족한 CPU는 작업 부하에서 멈춘 것처럼 보이게 할 수 있습니다.",
    tip: "오류 없는 멈춤은 악성코드 또는 성능 부족을 의심하세요."
  },
  {
    id: 14, category: "Disk Management", type: "single",
    en: "How can a technician split a large Windows 10 partition without losing data?",
    ko: "Windows 10의 큰 파티션을 데이터 손실 없이 나누려면 어떻게 해야 하는가?",
    options: [
      ["Shrink it and create a new partition from unallocated space.", "기존 파티션을 축소하고 할당되지 않은 공간에 새 파티션을 만든다."],
      ["Delete it and format two new partitions.", "삭제 후 두 파티션으로 포맷한다."],
      ["Reinitialize the disk.", "디스크를 다시 초기화한다."],
      ["Delete it and create two new partitions.", "삭제 후 두 개의 새 파티션을 만든다."]
    ], answer: [0],
    expEn: "Shrinking preserves the existing file system and turns freed capacity into unallocated space for a new volume.",
    expKo: "축소는 기존 파일 시스템을 보존하며, 줄어든 공간을 새 볼륨용 미할당 공간으로 만듭니다.",
    tip: "데이터 보존이 핵심이면 Delete가 아니라 Shrink."
  },
  {
    id: 15, category: "Mobile Management", type: "single",
    en: "What is achieved through MDM policy implementation?",
    ko: "MDM 정책을 적용하면 무엇을 할 수 있는가?",
    options: [
      ["Set policies for applications allowed on a device.", "장치에서 허용되는 앱에 대한 정책을 설정한다."],
      ["Inventory all corporate hardware assets.", "모든 회사 하드웨어 자산을 조사한다."],
      ["Block and track all incoming TCP connections.", "모든 수신 TCP 연결을 차단·추적한다."],
      ["Log the onboarding of BYOD devices.", "BYOD 장치 등록 기록만 남긴다."]
    ], answer: [0],
    expEn: "Mobile Device Management enforces device security and application policies, including which apps may be installed or used.",
    expKo: "모바일 장치 관리는 설치·사용 가능한 앱을 포함한 장치 보안 및 애플리케이션 정책을 적용합니다.",
    tip: "MDM = Mobile Device를 회사 정책으로 Manage."
  },
  {
    id: 16, category: "Windows Security", type: "single",
    en: "A user selects Run as Administrator and approves UAC, but the operation fails. What is the reason?",
    ko: "사용자가 관리자 권한으로 실행하고 UAC를 승인했지만 작업이 실패했다. 이유는?",
    options: [
      ["UAC has no elevated privileges option.", "UAC에 권한 상승 옵션이 없다."],
      ["The user is not in the administrators group.", "사용자가 관리자 그룹 구성원이 아니다."],
      ["The login password is invalid.", "로그인 암호가 잘못되었다."],
      ["The directory is read-only.", "파일이 있는 디렉터리가 읽기 전용이다."]
    ], answer: [1],
    expEn: "Consent alone does not grant administrator rights to an account that lacks the required group membership or credentials.",
    expKo: "UAC 승인만으로 관리자 권한이 생기지는 않습니다. 계정에 관리자 그룹 권한이나 관리자 자격 증명이 필요합니다.",
    tip: "UAC 승인과 관리자 자격은 별개입니다."
  },
  {
    id: 17, category: "Customer Support", type: "single",
    en: "A customer seems unable to perform a simple requested operation. What should the technician do?",
    ko: "고객이 요청받은 간단한 작업을 수행하기 어려워한다. 기술자는 어떻게 해야 하는가?",
    options: [
      ["Ask the customer to find someone more experienced.", "더 숙련된 사람을 찾으라고 한다."],
      ["Say it is simple and ask them to try again.", "간단한 일이라고 말하고 다시 시킨다."],
      ["Say another technician will explain.", "다른 기술자가 설명할 것이라고 한다."],
      ["Ask whether the customer prefers instructions in a different way.", "다른 방식의 안내를 원하는지 확인한다."]
    ], answer: [3],
    expEn: "Good support adapts communication to the customer's needs without belittling or dismissing them.",
    expKo: "좋은 고객 지원은 고객을 무시하지 않고, 고객이 이해하기 편한 방식으로 설명을 조정합니다.",
    tip: "고객이 못 따라오면 난이도가 아니라 설명 방식을 바꾸세요."
  },
  {
    id: 18, category: "Professional Ethics", type: "single",
    en: "A technician copied commercial movies to a company server to share with colleagues. How is this classified?",
    ko: "기술자가 상업 영화를 회사 서버에 복사해 동료들과 공유했다. 어떻게 분류되는가?",
    options: [["Ethically wrong and illegal", "윤리적으로 잘못이며 불법"], ["Illegal but ethical", "불법이지만 윤리적"], ["Ethically wrong but legal", "윤리적으로 잘못이지만 합법"], ["Acceptable", "허용 가능"]],
    answer: [0],
    expEn: "Unauthorized copying and distribution infringes copyright and also violates professional ethics.",
    expKo: "허가 없는 복제와 배포는 저작권을 침해하며 직업 윤리에도 어긋납니다.",
    tip: "상업 콘텐츠 무단 공유 = 불법 + 비윤리."
  },
  {
    id: 19, category: "Privacy", type: "single",
    en: "What is the best definition of personally identifiable information (PII)?",
    ko: "개인 식별 정보(PII)의 가장 적절한 정의는?",
    options: [
      ["Data tracking consumers' digital behavior", "소비자의 디지털 행동을 추적하는 데이터"],
      ["Data for anonymous browsing", "익명 탐색을 위한 데이터"],
      ["Cookie data used to track a consumer", "쿠키로 소비자를 추적하는 데이터"],
      ["Data used to distinguish the identities of individuals", "개인의 신원을 구별하는 데 쓰이는 데이터"]
    ], answer: [3],
    expEn: "PII is information that identifies or can be linked to a specific individual.",
    expKo: "PII는 특정 개인을 직접 식별하거나 그 개인과 연결할 수 있는 정보입니다.",
    tip: "PII의 I는 Identifiable, 즉 사람을 알아볼 수 있는 정보입니다."
  },
  {
    id: 20, category: "Troubleshooting Process", type: "single",
    en: "A technician is confident an impatient customer's issue needs more RAM. What should the technician do?",
    ko: "기술자가 성급한 고객의 문제에 RAM이 더 필요하다고 확신한다. 먼저 무엇을 해야 하는가?",
    options: [
      ["Confirm the issue and give detailed solution instructions.", "문제를 확인하고 자세한 해결 지침을 제공한다."],
      ["Suggest buying a new computer.", "새 컴퓨터 구매를 권한다."],
      ["Criticize the original technician.", "기존 기술자를 비판한다."],
      ["Tell the customer to install a specific 2 GB module.", "특정 2GB 메모리를 설치하라고 한다."]
    ], answer: [0],
    expEn: "Even with a likely cause, the technician should confirm the issue before prescribing a precise solution.",
    expKo: "원인을 확신하더라도 먼저 문제를 확인한 뒤 정확하고 이해 가능한 해결 지침을 제공해야 합니다.",
    tip: "확신보다 확인이 먼저: Confirm, then solve."
  },
  {
    id: 21, category: "Windows Security", type: "single",
    en: "A UAC prompt requests a password while a technician works in system files on an employee laptop. What should happen next?",
    ko: "직원 노트북의 시스템 파일 작업 중 UAC가 암호를 요구한다. 다음 행동은?",
    options: [
      ["Shut down and email for the password.", "종료 후 이메일로 암호를 요청한다."],
      ["Boot from external media to bypass it.", "외부 미디어로 부팅해 우회한다."],
      ["Ask the employee to come and enter the credentials.", "직원이 직접 와서 자격 증명을 입력하게 한다."],
      ["Request the password over the phone.", "전화로 관리자 암호를 요청한다."]
    ], answer: [2],
    expEn: "Passwords should not be disclosed. The authorized user should enter credentials directly.",
    expKo: "암호는 다른 사람에게 알려 주면 안 됩니다. 권한 있는 사용자가 직접 자격 증명을 입력해야 합니다.",
    tip: "암호는 말로 전달하지 말고 소유자가 직접 입력."
  },
  {
    id: 22, category: "Help Desk", type: "multi", count: 2,
    en: "What two roles or tasks are associated with level two technicians?",
    ko: "2단계 기술자(Level 2)와 관련된 역할 또는 작업 두 가지는?",
    options: [
      ["Escalating a ticket to a higher-level technician", "티켓을 상위 기술자에게 에스컬레이션"],
      ["Remotely updating drivers and software", "원격으로 드라이버와 소프트웨어 업데이트"],
      ["Gathering information to initiate a work order", "작업 지시를 시작할 고객 정보 수집"],
      ["Prioritizing incoming calls by severity", "수신 전화를 심각도에 따라 우선순위 지정"]
    ], answer: [0, 1],
    expEn: "Level 2 handles more technical remote work and escalates cases that require deeper expertise.",
    expKo: "Level 2는 더 전문적인 원격 작업을 수행하고, 해결 범위를 넘는 문제는 상위 단계로 전달합니다.",
    tip: "Level 1은 접수, Level 2는 기술 작업과 추가 escalation."
  },
  {
    id: 23, category: "Computer Forensics", type: "multi", count: 2,
    en: "Which two storage locations contain persistent data useful to computer forensics specialists?",
    ko: "컴퓨터 포렌식 전문가가 활용할 수 있는 영구 데이터가 저장되는 두 위치는?",
    options: [["Solid-state drives", "SSD"], ["RAM", "RAM"], ["Hard disk drives", "HDD"], ["Cache memory", "캐시 메모리"]],
    answer: [0, 2],
    expEn: "SSDs and HDDs retain data without power. RAM and cache are volatile.",
    expKo: "SSD와 HDD는 전원이 없어도 데이터를 유지하는 비휘발성 저장장치입니다. RAM과 캐시는 휘발성입니다.",
    tip: "전원을 꺼도 남는 SSD/HDD가 persistent."
  },
  {
    id: 24, category: "Windows Migration", type: "single",
    en: "Which Microsoft-recommended tool transfers selected files, folders, profiles, and applications from an old PC to Windows 10?",
    ko: "기존 PC에서 Windows 10 PC로 선택한 파일, 폴더, 프로필 및 앱을 이전할 때 Microsoft 권장 도구는?",
    options: [["Upgrade Assistant", "업그레이드 도우미"], ["User State Migration Tool", "사용자 환경 마이그레이션 도구"], ["Task Manager", "작업 관리자"], ["PCmover Express", "PCmover Express"]],
    answer: [1],
    expEn: "USMT is Microsoft's enterprise migration tool for user files and settings.",
    expKo: "USMT는 사용자 파일과 설정을 이전하기 위한 Microsoft의 마이그레이션 도구입니다.",
    tip: "사용자 상태(User State)를 옮기면 USMT."
  },
  {
    id: 25, category: "Windows Migration", type: "single",
    en: "Which tool transfers user data and settings from an old Windows 10 PC to a new Windows 10 PC?",
    ko: "기존 Windows 10 PC의 사용자 데이터와 설정을 새 Windows 10 PC로 옮기는 도구는?",
    options: [["Windows User Manager", "Windows 사용자 관리자"], ["User State Migration Tool", "사용자 환경 마이그레이션 도구"], ["Windows Upgrade Assistant", "Windows 업그레이드 도우미"], ["Windows Easy Transfer", "Windows 사용자 환경 전송"]],
    answer: [1],
    expEn: "USMT captures and restores user accounts, files, and operating-system or application settings.",
    expKo: "USMT는 사용자 계정, 파일, 운영체제 및 앱 설정을 캡처하고 새 PC에 복원합니다.",
    tip: "24번과 같은 핵심: Windows 10 사용자 이전 = USMT."
  },
  {
    id: 26, category: "Windows Boot", type: "single",
    en: "After a Windows 10 boot reads BIOS/CMOS configuration settings, what is the next step?",
    ko: "Windows 10 부팅에서 BIOS/CMOS 설정을 읽은 다음 단계는?",
    options: [
      ["Boot-sector code runs and passes control to Boot Manager.", "부트 섹터 코드가 실행되어 Boot Manager로 제어를 넘긴다."],
      ["BIOS boots from the first drive with a valid boot sector.", "BIOS가 유효한 부트 섹터가 있는 첫 드라이브로 부팅한다."],
      ["WinLoad loads NTOSKRNL.EXE and HAL.DLL.", "WinLoad가 커널과 HAL을 로드한다."],
      ["NTOSKRNL.EXE starts WINLOGON.EXE.", "커널이 WINLOGON.EXE를 시작한다."]
    ], answer: [1],
    expEn: "After hardware settings are read and POST completes, BIOS follows the boot order to a drive with a valid boot sector.",
    expKo: "하드웨어 설정 확인과 POST 후 BIOS는 부팅 순서에 따라 유효한 부트 섹터가 있는 드라이브를 찾습니다.",
    tip: "BIOS 설정 읽기 → 부팅 가능한 Drive 찾기."
  },
  {
    id: 27, category: "Windows Installation", type: "single",
    en: "What is the default file system used during a fresh installation of Windows 10?",
    ko: "Windows 10을 새로 설치할 때 사용하는 기본 파일 시스템은?",
    options: [["FAT32", "FAT32"], ["HPFS", "HPFS"], ["FAT16", "FAT16"], ["NTFS", "NTFS"]],
    answer: [3],
    expEn: "Windows 10 uses NTFS by default for its system volume, supporting permissions, journaling, and large files.",
    expKo: "Windows 10 시스템 볼륨은 권한, 저널링, 대용량 파일을 지원하는 NTFS를 기본으로 사용합니다.",
    tip: "현대 Windows 기본 파일 시스템 = NTFS."
  },
  {
    id: 28, category: "Disk Partitions", type: "single",
    en: "Using the boot-sector standard with a maximum partition size of 2 TB, how many primary partitions are allowed?",
    ko: "최대 파티션 크기가 2TB인 부트 섹터 표준에서 허용되는 기본 파티션 최대 개수는?",
    options: [["4", "4개"], ["11", "11개"], ["32", "32개"], ["2", "2개"], ["16", "16개"], ["128", "128개"]],
    answer: [0],
    expEn: "The 2 TB clue identifies MBR, which supports up to four primary partitions.",
    expKo: "2TB 제한은 MBR을 뜻하며, MBR은 최대 4개의 기본 파티션을 지원합니다.",
    tip: "MBR 숫자 세트: 2TB, 4 primary."
  },
  {
    id: 29, category: "Windows Boot", type: "single",
    en: "After the Windows kernel takes over the boot process, what is the next step?",
    ko: "Windows 커널이 부팅 과정을 넘겨받은 다음 단계는?",
    options: [
      ["WinLoad loads NTOSKRNL.EXE and HAL.DLL.", "WinLoad가 커널과 HAL을 로드한다."],
      ["Boot sector passes control to Boot Manager.", "부트 섹터가 Boot Manager로 제어를 넘긴다."],
      ["WinLoad finds the boot partition.", "WinLoad가 부팅 파티션을 찾는다."],
      ["NTOSKRNL.EXE starts WINLOGON.EXE.", "NTOSKRNL.EXE가 WINLOGON.EXE를 시작한다."]
    ], answer: [3],
    expEn: "Once the kernel controls startup, it initializes the system and starts the Windows logon process.",
    expKo: "커널이 제어권을 받은 뒤 시스템을 초기화하고 Windows 로그인 프로세스인 WINLOGON을 시작합니다.",
    tip: "Kernel 다음은 사용자가 보는 Login."
  },
  {
    id: 30, category: "Windows Deployment", type: "single",
    en: "Which tool removes computer- and user-specific information before building a deployable Windows 10 image?",
    ko: "배포 가능한 Windows 10 이미지를 만들기 전 컴퓨터·사용자별 정보를 제거하는 도구는?",
    options: [["Windows Easy Transfer", "Windows 사용자 환경 전송"], ["sysprep.exe", "sysprep.exe"], ["Ntoskrnl.exe", "Ntoskrnl.exe"], ["Unattended.bat", "Unattended.bat"]],
    answer: [1],
    expEn: "Sysprep generalizes a Windows installation by removing unique system information before imaging.",
    expKo: "Sysprep은 이미징 전에 고유 시스템 정보를 제거해 Windows 설치를 일반화합니다.",
    tip: "배포 이미지 준비(System Preparation) = Sysprep."
  },
  {
    id: 31, category: "Windows Recovery", type: "single",
    en: "When might it be necessary to boot Windows 10 from a bootable recovery USB device?",
    ko: "언제 부팅 가능한 복구 USB로 Windows 10을 시작해야 할 수 있는가?",
    options: [["To repair the operating system", "운영체제를 복구하기 위해"], ["To disable background services", "백그라운드 서비스를 끄기 위해"], ["To delete registry keys", "레지스트리 키를 삭제하기 위해"], ["To install additional drivers", "추가 드라이버를 설치하기 위해"]],
    answer: [0],
    expEn: "Recovery media provides repair tools when the installed operating system cannot start normally.",
    expKo: "설치된 운영체제가 정상 부팅되지 않을 때 복구 미디어에서 복구 도구를 실행할 수 있습니다.",
    tip: "부팅 자체가 안 될 때 외부 Recovery USB."
  },
  {
    id: 32, category: "Operating Systems", type: "single",
    en: "Which statement is correct about installing a 32-bit OS on an x64 architecture computer?",
    ko: "x64 아키텍처 컴퓨터에 32비트 운영체제를 설치할 때 맞는 설명은?",
    options: [
      ["The OS will run correctly.", "운영체제가 정상 실행된다."],
      ["It will always use all available RAM.", "항상 모든 RAM을 사용한다."],
      ["It can address more than 128 GB.", "128GB 이상의 메모리를 주소 지정한다."],
      ["It provides better security.", "더 나은 보안을 제공한다."]
    ], answer: [0],
    expEn: "x64 processors are generally backward-compatible with 32-bit operating systems, though the OS retains 32-bit memory limits.",
    expKo: "x64 프로세서는 보통 32비트 OS와 하위 호환되므로 실행되지만, 32비트 메모리 제한은 그대로 적용됩니다.",
    tip: "x64는 x86을 실행 가능하지만 RAM 이점은 잃습니다."
  },
  {
    id: 33, category: "Windows Settings", type: "multi", count: 2,
    en: "Which two Control Panels are needed to create a local account with a password and a screen saver?",
    ko: "암호가 있는 로컬 계정과 화면 보호기를 설정할 때 필요한 제어판 두 가지는?",
    options: [["Hardware and Sound", "하드웨어 및 소리"], ["Network and Internet", "네트워크 및 인터넷"], ["Personalization", "개인 설정"], ["Programs", "프로그램"], ["User Accounts", "사용자 계정"]],
    answer: [2, 4],
    expEn: "User Accounts manages the local account and password; Personalization contains screen-saver settings.",
    expKo: "사용자 계정에서 계정·암호를 관리하고, 개인 설정에서 화면 보호기를 설정합니다.",
    tip: "사람은 User Accounts, 화면 모양은 Personalization."
  },
  {
    id: 34, category: "Data Destruction", type: "multi", count: 2,
    en: "A company permits reuse of wiped drives. Which two methods can wipe data from drives?",
    ko: "회사가 완전 삭제한 드라이브의 재사용을 허용한다. 데이터를 지우는 두 가지 방법은?",
    options: [["Degaussing equipment", "디가우징 장비"], ["Multifactor erasure", "다중 요소 삭제"], ["EFS encryption", "EFS 암호화"], ["Biometric scanner", "생체 인식 스캐너"], ["Low-level formatting", "로우 레벨 포맷"]],
    answer: [0, 4],
    expEn: "Degaussing disrupts magnetic data, and low-level formatting overwrites or reconstructs the drive's low-level layout.",
    expKo: "디가우징은 자기 데이터를 없애고, 로우 레벨 포맷은 드라이브의 낮은 수준 구조를 다시 기록해 데이터를 제거합니다.",
    tip: "물리적 자력 제거 Degauss + 깊은 포맷 Low-level."
  },
  {
    id: 35, category: "Access Control", type: "single",
    en: "Users have access beyond job roles and retain old permissions after changing positions. What violation is occurring?",
    ko: "사용자가 직무 이상의 권한을 갖고 보직 변경 후에도 이전 권한을 유지한다. 어떤 원칙 위반인가?",
    options: [["Password", "암호"], ["Audit", "감사"], ["Network policy", "네트워크 정책"], ["Least privilege", "최소 권한"]],
    answer: [3],
    expEn: "Least privilege requires users to have only the access needed for their current responsibilities.",
    expKo: "최소 권한 원칙은 사용자가 현재 업무에 필요한 권한만 갖도록 요구합니다.",
    tip: "필요한 만큼만 = Least privilege."
  },
  {
    id: 36, category: "Malware", type: "multi", count: 2,
    en: "What are two purposes of botnets?",
    ko: "봇넷의 목적 두 가지는?",
    options: [
      ["Withhold access until money is paid", "돈을 낼 때까지 컴퓨터 접근 차단"],
      ["Transmit viruses or spam to computers on a network", "네트워크 컴퓨터에 바이러스 또는 스팸 전송"],
      ["Gain access to restricted parts of the operating system", "운영체제의 제한 영역에 접근"],
      ["Record every keystroke", "모든 키 입력 기록"]
    ], answer: [1, 2],
    expEn: "Botnets coordinate compromised computers to distribute malicious content and can provide attackers privileged control.",
    expKo: "봇넷은 감염된 컴퓨터를 집단 제어해 악성 콘텐츠를 배포하고 제한된 시스템 영역에 접근하는 데 이용될 수 있습니다.",
    tip: "Botnet은 여러 감염 PC를 원격 조종하는 공격망."
  },
  {
    id: 37, category: "Malware Removal", type: "single",
    en: "After confirming virus removal, how should a technician verify full system functionality?",
    ko: "바이러스 제거를 확인한 후 전체 시스템 기능을 검증하려면 어떻게 해야 하는가?",
    options: [
      ["Ask the user what caused it.", "사용자에게 원인을 묻는다."],
      ["Document the procedures.", "수행 절차를 문서화한다."],
      ["Check for the latest OS patches and updates.", "최신 OS 패치와 업데이트를 확인한다."],
      ["Research to identify the problem.", "문제 식별을 위해 자료를 찾는다."]
    ], answer: [2],
    expEn: "Updating closes known vulnerabilities and helps ensure the cleaned system is secure and functioning on current software.",
    expKo: "최신 패치 적용 여부를 확인하면 알려진 취약점을 막고 정리된 시스템이 최신 상태로 정상 동작하는지 검증할 수 있습니다.",
    tip: "악성코드 제거 뒤 재발 방지 = Patch & Update."
  },
  {
    id: 38, category: "Malware", type: "single",
    en: "A specific internal company computer is launching attacks on other company computers. Which malware is being used?",
    ko: "회사 내부의 특정 컴퓨터가 다른 회사 컴퓨터를 공격하고 있다. 사용된 악성코드 유형은?",
    options: [["Trojan", "트로이 목마"], ["Spoofing", "스푸핑"], ["Rootkit", "루트킷"], ["Worm", "웜"]],
    answer: [0],
    expEn: "A Trojan can disguise itself as legitimate software and give an attacker control of the infected host to launch attacks.",
    expKo: "트로이 목마는 정상 프로그램처럼 위장해 공격자에게 감염 호스트의 제어권을 제공하고 다른 시스템 공격에 이용될 수 있습니다.",
    tip: "정상처럼 숨어 내부 PC를 공격 도구로 만드는 것은 Trojan."
  },
  {
    id: 39, category: "Administrative Security", type: "single",
    en: "What is a best practice when performing tasks requiring administrative access?",
    ko: "관리자 접근이 필요한 작업을 수행할 때 권장되는 모범 사례는?",
    options: [
      ["Always log in with an administrator account.", "항상 관리자 계정으로 로그인한다."],
      ["Use a standard account and Run as Administrator only when needed.", "표준 계정을 쓰고 필요할 때만 관리자 권한으로 실행한다."],
      ["Restart and log in as administrator.", "재시작 후 관리자로 로그인한다."],
      ["Always use the built-in Administrator.", "항상 기본 Administrator 계정을 쓴다."]
    ], answer: [1],
    expEn: "Using standard privileges normally and elevating only specific tasks follows least privilege and limits damage.",
    expKo: "평소에는 표준 권한을 쓰고 특정 작업만 권한 상승하면 최소 권한 원칙을 지키고 피해 범위를 줄일 수 있습니다.",
    tip: "평소 Standard, 필요할 때만 Elevate."
  },
  {
    id: 40, category: "Troubleshooting Process", type: "single",
    en: "What is the next troubleshooting step after a theory of probable cause has been established?",
    ko: "가능한 원인에 대한 이론을 세운 다음 문제 해결 단계는?",
    options: [["Test the theory to determine the cause.", "원인 확인을 위해 이론을 검증한다."], ["Document findings and outcomes.", "발견 내용과 결과를 문서화한다."], ["Establish a plan of action.", "실행 계획을 수립한다."], ["Identify the exact problem.", "정확한 문제를 식별한다."]],
    answer: [0],
    expEn: "A theory remains a hypothesis until it is tested. Action planning comes after the cause is confirmed.",
    expKo: "이론은 검증 전까지 가설입니다. 테스트로 원인을 확인한 뒤 실행 계획을 세웁니다.",
    tip: "Identify → Theory → Test → Plan → Verify → Document."
  },
  {
    id: 41, category: "Windows Drivers", type: "single",
    en: "A driver installed three weeks ago causes freezes. How can it be reverted without losing data or apps?",
    ko: "3주 전에 설치한 드라이버가 멈춤을 일으킨다. 데이터나 앱 손실 없이 되돌리는 방법은?",
    options: [["Use Advanced Startup.", "고급 시작 옵션 사용"], ["Restart Windows Update services.", "Windows Update 서비스 재시작"], ["Reset this PC.", "이 PC 초기화"], ["Roll back the driver in Device Manager.", "장치 관리자에서 드라이버 롤백"]],
    answer: [3],
    expEn: "Driver Roll Back restores the previously installed driver without resetting Windows or user data.",
    expKo: "드라이버 롤백은 Windows나 사용자 데이터를 초기화하지 않고 이전 드라이버로 되돌립니다.",
    tip: "새 Driver 문제 = Device Manager의 Roll Back."
  },
  {
    id: 42, category: "Windows Commands", type: "single",
    en: "Which command-line tool can register an unregistered .dll file?",
    ko: "등록되지 않은 .dll 파일을 등록할 수 있는 명령줄 도구는?",
    options: [["net user", "net user"], ["regsvr32", "regsvr32"], ["type", "type"], ["sfc /scannow", "sfc /scannow"]],
    answer: [1],
    expEn: "Regsvr32 registers and unregisters DLL and ActiveX components in Windows.",
    expKo: "regsvr32는 Windows에서 DLL 및 ActiveX 구성 요소를 등록하거나 등록 해제합니다.",
    tip: "register server 32를 줄이면 regsvr32."
  },
  {
    id: 43, category: "Security Software", type: "single",
    en: "Which security solution should protect against adware programs?",
    ko: "애드웨어 프로그램으로부터 보호하기 위해 권장할 보안 솔루션은?",
    options: [["Encryption", "암호화"], ["Ping sweep", "핑 스윕"], ["Anti-malware software", "안티멀웨어 소프트웨어"], ["Port filtering", "포트 필터링"]],
    answer: [2],
    expEn: "Adware is unwanted or malicious software, so anti-malware tools detect, block, and remove it.",
    expKo: "애드웨어는 원치 않는 또는 악성 소프트웨어이므로 안티멀웨어 도구로 탐지, 차단, 제거합니다.",
    tip: "Adware도 malware 범주 → Anti-malware."
  },
  {
    id: 44, category: "Operating Systems", type: "single",
    en: "True or False? Multithreading describes an operating system that can support two or more CPUs.",
    ko: "참/거짓: 멀티스레딩은 두 개 이상의 CPU를 지원하는 운영체제를 뜻한다.",
    options: [["False", "거짓"], ["True", "참"]],
    answer: [0],
    expEn: "Multithreading means running multiple threads within processes. Supporting multiple CPUs is multiprocessing.",
    expKo: "멀티스레딩은 프로세스 안의 여러 스레드를 실행하는 것이며, 여러 CPU 지원은 멀티프로세싱입니다.",
    tip: "Thread 여러 개 = Multithreading, Processor 여러 개 = Multiprocessing."
  },
  {
    id: 45, category: "Mobile Operating Systems", type: "single",
    en: "The statement 'The icon on the Home screen is a shortcut to the app' relates to which mobile OS?",
    ko: "'홈 화면의 아이콘은 앱으로 연결되는 바로가기이다'라는 설명은 어느 모바일 OS에 해당하는가?",
    options: [["iOS only", "iOS만"], ["Both iOS and Android", "iOS와 Android 모두"], ["Android only", "Android만"], ["Neither", "둘 다 아님"]],
    answer: [1],
    expEn: "On both iOS and Android, tapping an application icon on the Home screen launches the associated app.",
    expKo: "iOS와 Android 모두 홈 화면의 앱 아이콘을 누르면 연결된 앱이 실행됩니다.",
    tip: "홈 화면 앱 아이콘의 기본 역할은 두 OS 모두 동일합니다."
  }
];
