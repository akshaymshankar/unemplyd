/* flightplan. — the A→Z placement sheet (data)
   Edit the syllabus here. The page (sheet.html + js/sheet.js) renders whatever is in this file.

   Shape
     legs[]   → one stage of the route (aptitude, language, core CS, domain, AI)
     topics[] → a collapsible chapter inside a leg
     items[]  → one checkbox row
       t     title (phrase interview questions as questions)
       u     study link; in the language leg it can be {c, cpp, py, java} for a per-language link
       p     optional practice link
       star  1 = must-do before interviews
       d     only show for these tracks: 'emb' | 'it' | 'cloud' (space separated)
       only  only show for these languages: 'c' | 'cpp' | 'py' (space separated)

   IDs: progress is saved by leg/topic/title, so renaming a title resets that one row. */
(function () {
  const G = s => 'https://www.geeksforgeeks.org/' + s + '/';
  const IB = s => 'https://www.indiabix.com/' + s + '/';
  const W = s => 'https://www.w3schools.com/' + s;
  const LC = s => 'https://leetcode.com/problems/' + s + '/';
  const L = (c, cpp, py, java) => ({ c: W('c/' + c + '.php'), cpp: W('cpp/' + cpp + '.asp'), py: W('python/' + py + '.asp'), java: W('java/' + java + '.asp') });

  window.FLIGHTPLAN = {
    name: 'flightplan.',
    tagline: 'The A→Z placement sheet. Aptitude to AI agents, in the order interviews ask for it.',

    langs: [
      { id: 'c', label: 'C', note: 'Closest to the hardware. The default for embedded.' },
      { id: 'cpp', label: 'C++', note: 'C plus OOP and the STL. The favourite for DSA rounds.' },
      { id: 'py', label: 'Python', note: 'Fastest to write. Great for IT, cloud and AI work.' },
      { id: 'java', label: 'Java', note: 'The service-company classic: OOP, collections, Spring backends.' }
    ],

    tracks: [
      { id: 'emb', label: 'Embedded', code: 'EMB', note: 'Firmware, microcontrollers, Embedded C, RTOS, automotive and IoT.' },
      { id: 'it', label: 'IT / Software', code: 'IT', note: 'Product and service companies: DSA, OOP, web, APIs, SQL.' },
      { id: 'cloud', label: 'Cloud / DevOps', code: 'CLD', note: 'Linux, networking, AWS, Docker, Kubernetes, CI/CD.' }
    ],

    legs: [
      /* ================= LEG 01 ================= */
      {
        id: 'apt', n: '01', name: 'Aptitude & Logic', gate: 'PRE-FLIGHT',
        line: 'Round one at almost every campus drive. Speed and accuracy, not genius.',
        topics: [
          { id: 'quant', name: 'Quantitative aptitude', items: [
            { t: 'Number system, divisibility and remainders', u: IB('aptitude/numbers'), star: 1 },
            { t: 'HCF and LCM', u: IB('aptitude/problems-on-hcf-and-lcm') },
            { t: 'Simplification and approximation', u: IB('aptitude/simplification') },
            { t: 'Percentages', u: IB('aptitude/percentage'), star: 1 },
            { t: 'Profit and loss', u: IB('aptitude/profit-and-loss'), star: 1 },
            { t: 'Simple interest', u: IB('aptitude/simple-interest') },
            { t: 'Compound interest', u: IB('aptitude/compound-interest') },
            { t: 'Ratio and proportion', u: IB('aptitude/ratio-and-proportion'), star: 1 },
            { t: 'Averages', u: IB('aptitude/average') },
            { t: 'Problems on ages', u: IB('aptitude/problems-on-ages') },
            { t: 'Mixtures and alligation', u: IB('aptitude/alligation-or-mixture') },
            { t: 'Time and work', u: IB('aptitude/time-and-work'), star: 1 },
            { t: 'Pipes and cisterns', u: IB('aptitude/pipes-and-cistern') },
            { t: 'Time, speed and distance', u: IB('aptitude/time-and-distance'), star: 1 },
            { t: 'Problems on trains', u: IB('aptitude/problems-on-trains') },
            { t: 'Boats and streams', u: IB('aptitude/boats-and-streams') },
            { t: 'Permutations and combinations', u: IB('aptitude/permutation-and-combination'), star: 1 },
            { t: 'Probability', u: IB('aptitude/probability'), star: 1 },
            { t: 'Clocks', u: IB('aptitude/clock') },
            { t: 'Calendars', u: IB('aptitude/calendar') },
            { t: 'Area, volume and mensuration', u: IB('aptitude/area') }
          ]},
          { id: 'logic', name: 'Logical reasoning', items: [
            { t: 'Number and letter series', u: IB('logical-reasoning/number-series'), star: 1 },
            { t: 'Coding and decoding', u: G('aptitude/coding-decoding'), star: 1 },
            { t: 'Blood relations', u: IB('verbal-reasoning/blood-relation-test'), star: 1 },
            { t: 'Direction sense', u: IB('verbal-reasoning/direction-sense-test') },
            { t: 'Seating arrangement', u: IB('verbal-reasoning/seating-arrangement'), star: 1 },
            { t: 'Syllogisms', u: IB('verbal-reasoning/syllogism') },
            { t: 'Statements and assumptions', u: IB('logical-reasoning/statement-and-assumption') },
            { t: 'Cause and effect', u: IB('logical-reasoning/cause-and-effect') },
            { t: 'Data sufficiency', u: IB('verbal-reasoning/data-sufficiency') },
            { t: 'Puzzles (scheduling, ordering, grids)', u: IB('puzzles/logical-puzzles') }
          ]},
          { id: 'verbal', name: 'Verbal ability', items: [
            { t: 'Reading comprehension', u: IB('verbal-ability/comprehension') },
            { t: 'Spotting errors and sentence correction', u: IB('verbal-ability/spotting-errors'), star: 1 },
            { t: 'Para jumbles (sentence ordering)', u: IB('verbal-ability/ordering-of-sentences') },
            { t: 'Synonyms and antonyms', u: IB('verbal-ability/synonyms') },
            { t: 'Sentence improvement', u: IB('verbal-ability/sentence-improvement') }
          ]},
          { id: 'di', name: 'Data interpretation', items: [
            { t: 'Tables', u: IB('data-interpretation/table-charts') },
            { t: 'Bar charts', u: IB('data-interpretation/bar-charts') },
            { t: 'Pie charts', u: IB('data-interpretation/pie-charts') },
            { t: 'Line graphs', u: IB('data-interpretation/line-charts') }
          ]}
        ]
      },

      /* ================= LEG 02 ================= */
      {
        id: 'lang', n: '02', name: 'Programming language', gate: 'COCKPIT', picksLang: true,
        line: 'Pick one language and go deep. Links below follow the language you choose.',
        topics: [
          { id: 'basics', name: 'Basics', items: [
            { t: 'Variables and data types', u: L('c_variables', 'cpp_variables', 'python_variables', 'java_variables'), star: 1 },
            { t: 'Operators', u: L('c_operators', 'cpp_operators', 'python_operators', 'java_operators') },
            { t: 'Input and output', u: L('c_user_input', 'cpp_user_input', 'python_user_input', 'java_user_input') },
            { t: 'If / else and switch', u: L('c_conditions', 'cpp_conditions', 'python_conditions', 'java_conditions'), star: 1 },
            { t: 'While loops', u: L('c_while_loop', 'cpp_while_loop', 'python_while_loops', 'java_while_loop') },
            { t: 'For loops', u: L('c_for_loop', 'cpp_for_loop', 'python_for_loops', 'java_for_loop'), star: 1 },
            { t: 'Functions', u: L('c_functions', 'cpp_functions', 'python_functions', 'java_methods'), star: 1 },
            { t: 'Recursion', u: L('c_functions_recursion', 'cpp_functions_recursion', 'python_recursion', 'java_recursion'), star: 1 },
            { t: 'Pattern printing (loops practice)', u: G('pattern-programs-in-c'), only: 'c cpp' },
            { t: 'Pattern printing (loops practice)', u: G('programs-printing-pyramid-patterns-python'), only: 'py' },
            { t: 'Pattern printing (loops practice)', u: G('java-pattern-programs'), only: 'java' }
          ]},
          { id: 'arrays', name: 'Arrays and strings', items: [
            { t: 'Arrays', u: L('c_arrays', 'cpp_arrays', 'python_lists', 'java_arrays'), star: 1 },
            { t: 'Multi-dimensional arrays (matrices)', u: L('c_arrays_multi', 'cpp_arrays_multi', 'python_lists', 'java_arrays_multi') },
            { t: 'Strings', u: L('c_strings', 'cpp_strings', 'python_strings', 'java_strings'), star: 1 },
            { t: 'Reverse an array', u: G('write-a-program-to-reverse-an-array-or-string'), p: LC('reverse-string') },
            { t: 'Find the largest and second largest element', u: G('find-second-largest-element-array'), star: 1 },
            { t: 'Check if a string is a palindrome', u: G('c-program-check-given-string-palindrome'), p: LC('valid-palindrome') },
            { t: 'Count vowels, words and character frequency', u: G('program-count-vowels-string-iterative-recursive') },
            { t: 'Two Sum', u: G('check-if-pair-with-given-sum-exists-in-array'), p: LC('two-sum'), star: 1 },
            { t: 'Maximum subarray sum (Kadane)', u: G('largest-sum-contiguous-subarray'), p: LC('maximum-subarray'), star: 1 },
            { t: 'Move zeroes / rotate an array', u: G('move-zeroes-end-array'), p: LC('move-zeroes') }
          ]},
          { id: 'memory', name: 'Pointers and memory', items: [
            { t: 'Pointers', u: L('c_pointers', 'cpp_pointers', 'python_variables'), only: 'c cpp', star: 1 },
            { t: 'Pointer arithmetic and arrays', u: G('pointer-arithmetics-in-c-with-examples'), only: 'c cpp' },
            { t: 'References vs pointers', u: G('pointers-vs-references-cpp'), only: 'cpp' },
            { t: 'Structures and unions', u: L('c_structs', 'cpp_structs', 'python_classes'), only: 'c cpp' },
            { t: 'Dynamic memory: malloc, calloc, realloc, free', u: G('dynamic-memory-allocation-in-c-using-malloc-calloc-free-and-realloc'), only: 'c cpp', star: 1 },
            { t: 'new / delete and smart pointers', u: G('smart-pointers-cpp'), only: 'cpp' },
            { t: 'Stack vs heap memory', u: G('stack-vs-heap-memory-allocation'), star: 1 },
            { t: 'Mutable vs immutable objects', u: G('mutable-vs-immutable-objects-in-python'), only: 'py', star: 1 },
            { t: 'How Python manages memory (references, GC)', u: G('memory-management-in-python'), only: 'py' },
            { t: 'Shallow vs deep copy', u: G('copy-python-deep-copy-shallow-copy'), only: 'py' },
            { t: 'JDK vs JRE vs JVM', u: G('differences-jdk-jre-jvm'), only: 'java', star: 1 },
            { t: 'How Java manages memory: heap, stack and garbage collection', u: G('garbage-collection-java'), only: 'java', star: 1 },
            { t: 'Why are Strings immutable? String vs StringBuilder', u: G('string-vs-stringbuilder-vs-stringbuffer-in-java'), only: 'java', star: 1 },
            { t: '== vs equals()', u: G('difference-equals-method-java'), only: 'java' },
            { t: 'File handling', u: L('c_files', 'cpp_files', 'python_file_handling', 'java_files') }
          ]},
          { id: 'oop', name: 'OOP', items: [
            { t: 'Classes and objects', u: L('c_structs', 'cpp_classes', 'python_classes', 'java_classes'), only: 'cpp py java', star: 1 },
            { t: 'Constructors and destructors', u: L('c_structs', 'cpp_constructors', 'python_classes', 'java_constructors'), only: 'cpp py java' },
            { t: 'Encapsulation', u: L('c_structs', 'cpp_encapsulation', 'python_classes', 'java_encapsulation'), only: 'cpp py java' },
            { t: 'Inheritance', u: L('c_structs', 'cpp_inheritance', 'python_inheritance', 'java_inheritance'), only: 'cpp py java', star: 1 },
            { t: 'Polymorphism (overloading vs overriding)', u: L('c_structs', 'cpp_polymorphism', 'python_polymorphism', 'java_polymorphism'), only: 'cpp py java', star: 1 },
            { t: 'Abstraction, abstract classes and interfaces', u: G('abstraction-in-cpp'), only: 'cpp' },
            { t: 'Abstract base classes', u: G('abstract-base-class-abc-in-python'), only: 'py' },
            { t: 'Virtual functions and the vtable', u: G('virtual-function-cpp'), only: 'cpp', star: 1 },
            { t: 'Four pillars of OOP (interview recap)', u: G('introduction-of-object-oriented-programming'), star: 1 },
            { t: 'Abstract classes vs interfaces', u: G('difference-between-abstract-class-and-interface-in-java'), only: 'java', star: 1 },
            { t: 'final, finally and finalize', u: G('g-fact-24-finalfinally-and-finalize-in-java'), only: 'java' },
            { t: 'Can you do OOP-style design in C? (structs + function pointers)', u: G('function-pointer-in-c'), only: 'c' }
          ]},
          { id: 'lib', name: 'Built-ins and standard library', items: [
            { t: 'STL: vector, map, set, unordered_map', u: G('the-c-standard-template-library-stl'), only: 'cpp', star: 1 },
            { t: 'STL algorithms: sort, binary_search, lower_bound', u: G('sort-c-stl'), only: 'cpp' },
            { t: 'Lists, tuples, sets and dictionaries', u: W('python/python_dictionaries.asp'), only: 'py', star: 1 },
            { t: 'List comprehensions', u: W('python/python_lists_comprehension.asp'), only: 'py' },
            { t: 'Lambda, map, filter', u: W('python/python_lambda.asp'), only: 'py' },
            { t: 'Exceptions (try / except)', u: W('python/python_try_except.asp'), only: 'py' },
            { t: 'Generators and iterators', u: W('python/python_iterators.asp'), only: 'py' },
            { t: 'Decorators', u: G('decorators-in-python'), only: 'py' },
            { t: 'Collections framework: ArrayList, HashMap, HashSet', u: G('collections-in-java-2'), only: 'java', star: 1 },
            { t: 'How does HashMap work internally?', u: G('internal-working-of-hashmap-java'), only: 'java', star: 1 },
            { t: 'Exceptions: checked vs unchecked, try / catch', u: G('checked-vs-unchecked-exceptions-in-java'), only: 'java' },
            { t: 'Lambdas and the Streams API', u: G('stream-in-java'), only: 'java' },
            { t: 'Multithreading: Thread, Runnable, synchronized', u: G('multithreading-in-java'), only: 'java' },
            { t: 'Standard library: string.h, stdlib.h, math.h', u: G('c-library-functions'), only: 'c' }
          ]},
          { id: 'dsa', name: 'DSA essentials', items: [
            { t: 'Time and space complexity (Big-O)', u: G('analysis-algorithms-big-o-analysis'), star: 1 },
            { t: 'Linear search and binary search', u: G('binary-search'), p: LC('binary-search'), star: 1 },
            { t: 'Bubble, selection and insertion sort', u: G('sorting-algorithms') },
            { t: 'Merge sort and quick sort', u: G('merge-sort'), star: 1 },
            { t: 'Hashing (frequency counting)', u: G('hashing-data-structure'), p: LC('valid-anagram'), star: 1 },
            { t: 'Two pointers', u: G('two-pointers-technique'), p: LC('container-with-most-water') },
            { t: 'Sliding window', u: G('window-sliding-technique'), p: LC('longest-substring-without-repeating-characters'), d: 'it cloud' },
            { t: 'Linked list: insert, delete, reverse', u: G('reverse-a-linked-list'), p: LC('reverse-linked-list'), star: 1 },
            { t: 'Detect a loop in a linked list', u: G('detect-loop-in-a-linked-list'), p: LC('linked-list-cycle') },
            { t: 'Stack: valid parentheses', u: G('check-for-balanced-parentheses-in-an-expression'), p: LC('valid-parentheses'), star: 1 },
            { t: 'Queue and circular queue', u: G('introduction-to-circular-queue'), p: LC('design-circular-queue') },
            { t: 'Binary tree traversals', u: G('tree-traversals-inorder-preorder-and-postorder'), p: LC('binary-tree-inorder-traversal'), d: 'it cloud' },
            { t: 'Binary search tree basics', u: G('binary-search-tree-data-structure'), p: LC('validate-binary-search-tree'), d: 'it cloud' },
            { t: 'Graphs: BFS and DFS', u: G('breadth-first-search-or-bfs-for-a-graph'), p: LC('number-of-islands'), d: 'it cloud' },
            { t: 'Dynamic programming intro (climbing stairs, fibonacci)', u: G('dynamic-programming'), p: LC('climbing-stairs'), d: 'it' }
          ]},
          { id: 'ec', name: 'Embedded C', d: 'emb', items: [
            { t: 'What does const mean? const int *p vs int *const p', u: G('const-qualifier-in-c'), star: 1 },
            { t: 'What does volatile do, and when is it needed?', u: G('understanding-volatile-qualifier-in-c'), star: 1 },
            { t: 'Can a variable be both const and volatile?', u: G('understanding-volatile-qualifier-in-c') },
            { t: 'static: inside a function vs at file scope', u: G('static-variables-in-c'), star: 1 },
            { t: 'Storage classes: auto, register, static, extern', u: G('storage-classes-in-c') },
            { t: 'Memory layout of a C program (text, data, bss, heap, stack)', u: G('memory-layout-of-c-program'), star: 1 },
            { t: 'Bitwise operators', u: G('bitwise-operators-in-c-cpp'), star: 1 },
            { t: 'Set, clear, toggle and check a bit', u: G('set-clear-and-toggle-a-given-bit-of-a-number-in-c'), star: 1 },
            { t: 'Count set bits / check power of two', u: G('count-set-bits-in-an-integer'), p: LC('number-of-1-bits') },
            { t: 'Bit fields', u: G('bit-fields-c') },
            { t: 'Structure padding and packing', u: G('structure-member-alignment-padding-and-data-packing'), star: 1 },
            { t: 'Little vs big endian (and how to check)', u: G('little-and-big-endian-mystery'), star: 1 },
            { t: 'Function pointers and callbacks', u: G('function-pointer-in-c') },
            { t: 'Macros vs inline functions', u: G('difference-between-inline-and-macro-in-c') },
            { t: 'Dangling, wild and NULL pointers', u: G('dangling-void-null-wild-pointers') },
            { t: '100+ Embedded C interview questions (revision)', u: G('c/top-embedded-c-interview-questions-and-answers-for-2024'), star: 1 },
            { t: 'Accessing hardware registers with pointers', u: 'https://www.embedded.com/introduction-to-pointers-to-hardware-registers/' }
          ]}
        ]
      },

      /* ================= LEG 03 ================= */
      {
        id: 'core', n: '03', name: 'Core computer science', gate: 'ENGINES',
        line: 'The theory round. Know the why, and be able to draw it on a whiteboard.',
        topics: [
          { id: 'cn', name: 'Computer networks', items: [
            { t: 'OSI model: the 7 layers', u: G('open-systems-interconnection-model-osi'), star: 1 },
            { t: 'TCP/IP model and how it maps to OSI', u: G('tcp-ip-model'), star: 1 },
            { t: 'TCP vs UDP', u: G('differences-between-tcp-and-udp'), star: 1 },
            { t: 'TCP 3-way handshake', u: G('tcp-3-way-handshake-process'), star: 1 },
            { t: 'IP addressing: IPv4 vs IPv6', u: G('differences-between-ipv4-and-ipv6') },
            { t: 'Subnetting and CIDR', u: G('introduction-to-subnetting'), d: 'cloud', star: 1 },
            { t: 'MAC address vs IP address', u: G('difference-between-mac-address-and-ip-address') },
            { t: 'Hub vs switch vs router', u: G('difference-between-hub-switch-and-router') },
            { t: 'Ports and sockets', u: G('computer-networks/socket-in-computer-network') },
            { t: 'DNS: how a name becomes an IP', u: G('domain-name-system-dns-in-application-layer'), star: 1 },
            { t: 'ARP and DHCP', u: G('how-address-resolution-protocol-arp-works') },
            { t: 'HTTP vs HTTPS', u: G('difference-between-http-and-https'), star: 1 },
            { t: 'How does the TLS/SSL handshake work?', u: G('computer-networks/transport-layer-security-tls-handshake') },
            { t: 'HTTP methods and status codes', u: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Status', d: 'it cloud' },
            { t: 'What happens when you ping google.com? (ICMP)', u: G('ping-command-in-linux-with-examples'), star: 1 },
            { t: 'What happens when you type google.com in the browser?', u: G('computer-networks/what-happens-when-we-type-a-url'), star: 1 },
            { t: 'NAT: private vs public IPs', u: G('network-address-translation-nat'), d: 'cloud' },
            { t: 'Proxy vs reverse proxy', u: G('difference-between-forward-proxy-and-reverse-proxy'), d: 'it cloud' },
            { t: 'Cookies vs sessions', u: G('difference-between-session-and-cookies'), d: 'it' },
            { t: 'Firewalls and VPNs', u: G('introduction-of-firewall-in-computer-network'), d: 'cloud' }
          ]},
          { id: 'os', name: 'Operating systems', items: [
            { t: 'What is an OS? Kernel types (monolithic vs micro)', u: G('kernel-in-operating-system') },
            { t: 'Process vs thread', u: G('difference-between-process-and-thread'), star: 1 },
            { t: 'Process states and the PCB', u: G('states-of-a-process-in-operating-systems') },
            { t: 'Context switching', u: G('context-switch-in-operating-system') },
            { t: 'Multiprogramming vs multitasking vs multithreading vs multiprocessing', u: G('difference-between-multitasking-multithreading-and-multiprocessing'), star: 1 },
            { t: 'CPU scheduling: FCFS, SJF, Round Robin, Priority', u: G('cpu-scheduling-in-operating-systems'), star: 1 },
            { t: 'User mode vs kernel mode, and system calls', u: G('introduction-of-system-call') },
            { t: 'Inter-process communication (pipes, shared memory, message queues)', u: G('inter-process-communication-ipc') },
            { t: 'Race condition and the critical section problem', u: G('introduction-of-process-synchronization'), star: 1 },
            { t: 'Mutex vs semaphore', u: G('mutex-vs-semaphore'), star: 1 },
            { t: 'Producer-consumer problem', u: G('producer-consumer-problem-using-semaphores-set-1') },
            { t: 'Deadlock: the 4 necessary conditions', u: G('introduction-of-deadlock-in-operating-system'), star: 1 },
            { t: 'Deadlock prevention, avoidance (Banker\'s) and detection', u: G('bankers-algorithm-in-operating-system-2') },
            { t: 'Paging and segmentation', u: G('paging-in-operating-system'), star: 1 },
            { t: 'Virtual memory and page faults', u: G('virtual-memory-in-operating-system'), star: 1 },
            { t: 'Page replacement: FIFO, LRU, Optimal', u: G('page-replacement-algorithms-in-operating-systems') },
            { t: 'Thrashing', u: G('techniques-to-handle-thrashing') },
            { t: 'Internal vs external fragmentation', u: G('difference-between-internal-and-external-fragmentation') },
            { t: 'Interrupts and interrupt handling (ISR)', u: G('interrupts'), d: 'emb', star: 1 },
            { t: 'What is an RTOS? Hard vs soft real time', u: G('real-time-operating-system-rtos'), d: 'emb', star: 1 },
            { t: 'Priority inversion (and priority inheritance)', u: G('priority-inversion-what-the-heck'), d: 'emb' },
            { t: 'Linux essential commands', u: G('basic-linux-commands'), d: 'cloud it', star: 1 },
            { t: 'Linux file permissions (chmod, chown)', u: G('permissions-in-linux'), d: 'cloud' },
            { t: 'Processes in Linux (ps, top, kill, nohup)', u: G('process-management-in-linux'), d: 'cloud' }
          ]},
          { id: 'dbms', name: 'DBMS', items: [
            { t: 'DBMS vs RDBMS', u: G('difference-between-rdbms-and-dbms') },
            { t: 'ER model', u: G('introduction-of-er-model') },
            { t: 'Keys: primary, candidate, super, composite', u: G('types-of-keys-in-relational-model-candidate-super-primary-alternate-and-foreign'), star: 1 },
            { t: 'Foreign key and referential integrity', u: G('foreign-key-constraint-in-sql'), star: 1 },
            { t: 'Normalization: 1NF, 2NF, 3NF, BCNF', u: G('normal-forms-in-dbms'), star: 1 },
            { t: 'ACID properties', u: G('acid-properties-in-dbms'), star: 1 },
            { t: 'Transactions and concurrency control', u: G('concurrency-control-in-dbms') },
            { t: 'SQL joins: inner, left, right, full', u: G('sql-join-set-1-inner-left-right-and-full-joins'), star: 1 },
            { t: 'GROUP BY, HAVING and aggregate functions', u: G('sql-group-by') },
            { t: 'Find the 2nd / Nth highest salary', u: G('sql/sql-query-to-find-second-largest-salary'), p: LC('nth-highest-salary'), star: 1 },
            { t: 'Indexing: why it makes reads fast', u: G('indexing-in-databases-set-1'), star: 1 },
            { t: 'B and B+ trees', u: G('introduction-of-b-tree') },
            { t: 'Views, stored procedures and triggers', u: G('sql-views'), d: 'it' },
            { t: 'Database sharding', u: G('what-is-sharding'), star: 1 },
            { t: 'Partitioning and replication', u: G('data-replication-in-dbms') },
            { t: 'SQL vs NoSQL', u: G('difference-between-sql-and-nosql'), star: 1 },
            { t: 'CAP theorem', u: G('the-cap-theorem-in-dbms'), d: 'it cloud' }
          ]},
          { id: 'sd', name: 'System design', items: [
            { t: 'What is system design? HLD vs LLD', u: G('difference-between-high-level-design-and-low-level-design'), star: 1 },
            { t: 'Vertical vs horizontal scaling', u: G('system-design-horizontal-and-vertical-scaling'), star: 1 },
            { t: 'Load balancing', u: G('load-balancer-system-design-interview-question'), star: 1 },
            { t: 'Caching (and cache invalidation)', u: G('caching-system-design-concept-for-beginners'), star: 1 },
            { t: 'CDN', u: G('system-design/what-is-content-delivery-networkcdn-in-system-design') },
            { t: 'Consistent hashing', u: G('consistent-hashing') },
            { t: 'Monolith vs microservices', u: G('monolithic-vs-microservices-architecture'), star: 1 },
            { t: 'Message queues (Kafka, RabbitMQ)', u: G('message-queues-system-design') },
            { t: 'API gateway and rate limiting', u: G('rate-limiting-in-system-design') },
            { t: 'REST API design', u: G('rest-api-introduction') },
            { t: 'SOLID principles', u: G('solid-principle-in-programming-understand-with-real-life-examples'), d: 'it', star: 1 },
            { t: 'Design patterns: singleton, factory, observer', u: G('software-design-patterns'), d: 'it' },
            { t: 'Design a URL shortener', u: G('system-design-url-shortening-service'), star: 1 },
            { t: 'Design a chat app', u: G('designing-whatsapp-messenger-system-design'), d: 'it cloud' },
            { t: 'Firmware architecture: super loop vs RTOS tasks', u: 'https://www.embedded.com/bare-metal-vs-rtos/', d: 'emb' }
          ]}
        ]
      },

      /* ================= LEG 04 ================= */
      {
        id: 'domain', n: '04', name: 'Domain track', gate: 'DESTINATION', picksTrack: true,
        line: 'Where you want to land. Your track also tunes legs 02 and 03 above.',
        topics: [
          /* ---- embedded ---- */
          { id: 'mcu', name: 'Microcontroller fundamentals', d: 'emb', items: [
            { t: 'Microprocessor vs microcontroller', u: G('whats-difference-between-microcontoller-%C2%B5c-and-microprocessor-%C2%B5p'), star: 1 },
            { t: 'Harvard vs von Neumann architecture', u: G('difference-between-von-neumann-and-harvard-architecture') },
            { t: 'Memory types: Flash, SRAM, EEPROM', u: G('difference-between-ram-and-rom') },
            { t: 'GPIO: configuring and driving pins', u: 'https://www.ti.com/lit/an/spma059/spma059.pdf' },
            { t: 'Timers, counters and PWM', u: G('pulse-width-modulation-pwm') },
            { t: 'ADC and DAC', u: G('analog-to-digital-conversion') },
            { t: 'Polling vs interrupts', u: G('difference-between-interrupt-and-polling'), star: 1 },
            { t: 'Watchdog timer', u: 'https://en.wikipedia.org/wiki/Watchdog_timer' },
            { t: 'DMA', u: G('direct-memory-access-dma-controller-in-computer-architecture') },
            { t: 'What happens at boot? Startup code and bootloader', u: G('booting-and-dual-booting-of-operating-system') }
          ]},
          { id: 'proto', name: 'Communication protocols', d: 'emb', items: [
            { t: 'UART', u: G('universal-asynchronous-receiver-transmitter-uart-protocol'), star: 1 },
            { t: 'SPI', u: G('what-is-serial-peripheral-interface-spi'), star: 1 },
            { t: 'I2C', u: G('i2c-communication-protocol'), star: 1 },
            { t: 'CAN bus (automotive)', u: 'https://en.wikipedia.org/wiki/CAN_bus' },
            { t: 'Serial vs parallel communication', u: G('difference-between-serial-and-parallel-transmission') }
          ]},
          { id: 'rtos', name: 'RTOS and embedded Linux', d: 'emb', items: [
            { t: 'Tasks, scheduler and priorities in FreeRTOS', u: 'https://www.freertos.org/Documentation/02-Kernel/02-Kernel-features/01-Tasks-and-co-routines/00-Tasks-and-co-routines', star: 1 },
            { t: 'Queues, semaphores and mutexes in an RTOS', u: 'https://www.freertos.org/Documentation/02-Kernel/02-Kernel-features/02-Queues-mutexes-and-semaphores/01-Queues' },
            { t: 'Embedded Linux vs RTOS', u: G('linux-unix/embedded-linux-for-iot-systems') },
            { t: 'Linux device drivers: char driver basics', u: 'https://linux-kernel-labs.github.io/refs/heads/master/labs/device_drivers.html' },
            { t: 'Debugging with a logic analyser, JTAG and GDB', u: 'https://sourceware.org/gdb/current/onlinedocs/gdb.html/' }
          ]},
          /* ---- IT ---- */
          { id: 'web', name: 'Web fundamentals', d: 'it', items: [
            { t: 'HTML, CSS and JavaScript basics', u: 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started', star: 1 },
            { t: 'How the DOM works', u: 'https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction' },
            { t: 'Frontend frameworks: what React solves', u: 'https://react.dev/learn' },
            { t: 'What is a REST API? GET, POST, PUT, DELETE', u: G('rest-api-introduction'), star: 1 },
            { t: 'Build a backend: Express or FastAPI', u: 'https://fastapi.tiangolo.com/tutorial/', star: 1 },
            { t: 'Authentication: sessions vs JWT', u: G('json-web-token-jwt') },
            { t: 'CORS', u: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS' }
          ]},
          { id: 'eng', name: 'Software engineering practice', d: 'it', items: [
            { t: 'Git: commit, branch, merge, rebase, pull request', u: 'https://git-scm.com/book/en/v2', star: 1 },
            { t: 'SDLC models: waterfall vs agile', u: G('software-development-life-cycle-sdlc'), star: 1 },
            { t: 'Agile and Scrum', u: G('software-engineering/what-is-scrum') },
            { t: 'Unit, integration and system testing', u: G('types-software-testing') },
            { t: 'Writing clean code and code reviews', u: G('tips-to-write-clean-and-better-code') },
            { t: 'Resume project: a full-stack CRUD app, deployed', u: 'https://roadmap.sh/full-stack', star: 1 }
          ]},
          /* ---- cloud ---- */
          { id: 'cbase', name: 'Cloud fundamentals', d: 'cloud', items: [
            { t: 'What is cloud computing? IaaS vs PaaS vs SaaS', u: G('cloud-based-services'), star: 1 },
            { t: 'Public, private and hybrid cloud', u: G('types-of-cloud') },
            { t: 'Virtualization and hypervisors', u: G('virtualization-cloud-computing-types'), star: 1 },
            { t: 'Regions and availability zones', u: 'https://aws.amazon.com/about-aws/global-infrastructure/regions_az/' },
            { t: 'Shared responsibility model', u: 'https://aws.amazon.com/compliance/shared-responsibility-model/' }
          ]},
          { id: 'aws', name: 'AWS core services', d: 'cloud', items: [
            { t: 'EC2: launching and connecting to a VM', u: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html', star: 1 },
            { t: 'S3: buckets, objects, storage classes', u: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html', star: 1 },
            { t: 'IAM: users, roles, policies, least privilege', u: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html', star: 1 },
            { t: 'VPC: subnets, route tables, security groups', u: 'https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html', star: 1 },
            { t: 'Lambda and serverless', u: 'https://docs.aws.amazon.com/lambda/latest/dg/welcome.html' },
            { t: 'RDS vs DynamoDB', u: 'https://aws.amazon.com/products/databases/' },
            { t: 'Load balancers and auto scaling', u: 'https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html' },
            { t: 'CloudWatch: logs, metrics and alarms', u: 'https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html' }
          ]},
          { id: 'devops', name: 'DevOps toolchain', d: 'cloud', items: [
            { t: 'Shell scripting (bash)', u: G('introduction-linux-shell-shell-scripting'), star: 1 },
            { t: 'Docker: images, containers, Dockerfile', u: 'https://docs.docker.com/get-started/', star: 1 },
            { t: 'Containers vs virtual machines', u: G('difference-between-virtual-machines-and-containers'), star: 1 },
            { t: 'Kubernetes: pods, deployments, services', u: 'https://kubernetes.io/docs/concepts/overview/', star: 1 },
            { t: 'CI/CD pipelines with GitHub Actions', u: 'https://docs.github.com/en/actions/get-started/understand-github-actions' },
            { t: 'Infrastructure as code with Terraform', u: 'https://developer.hashicorp.com/terraform/intro' },
            { t: 'Monitoring and observability', u: 'https://prometheus.io/docs/introduction/overview/' },
            { t: 'Git for DevOps workflows', u: 'https://git-scm.com/book/en/v2' }
          ]}
        ]
      },

      /* ================= LEG 05 ================= */
      {
        id: 'ai', n: '05', name: 'AI, agents and shipping', gate: 'CRUISE ALTITUDE',
        line: 'Ending on a high note. Every team now asks what you have built with AI.',
        topics: [
          { id: 'aibase', name: 'AI fundamentals', items: [
            { t: 'AI vs ML vs deep learning', u: G('difference-between-artificial-intelligence-vs-machine-learning-vs-deep-learning'), star: 1 },
            { t: 'Supervised vs unsupervised vs reinforcement learning', u: G('supervised-unsupervised-learning') },
            { t: 'What is a neural network?', u: G('neural-networks-a-beginners-guide') },
            { t: 'What is an LLM? Tokens and context windows', u: 'https://platform.claude.com/docs/en/about-claude/glossary', star: 1 },
            { t: 'Prompt engineering basics', u: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview', star: 1 },
            { t: 'Embeddings and vector databases', u: G('data-science/what-is-a-vector-database') }
          ]},
          { id: 'api', name: 'APIs and API keys', items: [
            { t: 'What is an API?', u: G('what-is-an-api'), star: 1 },
            { t: 'What is an API key, and why must it stay secret?', u: G('what-is-api-key'), star: 1 },
            { t: 'Store keys in environment variables, never in code', u: 'https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning', star: 1 },
            { t: 'Make your first LLM API call', u: 'https://platform.claude.com/docs/en/get-started', star: 1 },
            { t: 'Rate limits, tokens and cost', u: 'https://platform.claude.com/docs/en/api/rate-limits' },
            { t: 'Streaming responses', u: 'https://platform.claude.com/docs/en/build-with-claude/streaming' }
          ]},
          { id: 'agents', name: 'AI agents', items: [
            { t: 'What is an AI agent? (vs a chatbot)', u: 'https://www.anthropic.com/research/building-effective-agents', star: 1 },
            { t: 'Tool use / function calling', u: 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview', star: 1 },
            { t: 'RAG: retrieval-augmented generation', u: G('what-is-retrieval-augmented-generation-rag'), star: 1 },
            { t: 'MCP: connecting agents to tools and data', u: 'https://modelcontextprotocol.io/' },
            { t: 'Agent loops, memory and planning', u: 'https://www.anthropic.com/research/building-effective-agents' },
            { t: 'Evaluating agents and adding guardrails', u: 'https://platform.claude.com/docs/en/test-and-evaluate/develop-tests' }
          ]},
          { id: 'deploy', name: 'Deploying agents and AI services', items: [
            { t: 'Wrap your agent in an API with FastAPI', u: 'https://fastapi.tiangolo.com/tutorial/first-steps/', star: 1 },
            { t: 'Containerise it with Docker', u: 'https://docs.docker.com/get-started/workshop/02_our_app/', star: 1 },
            { t: 'How do you deploy an AI agent? (to a cloud host)', u: 'https://render.com/docs/deploy-fastapi', star: 1 },
            { t: 'How do you deploy an AI service? (serverless functions)', u: 'https://docs.aws.amazon.com/lambda/latest/dg/lambda-python.html' },
            { t: 'Secrets in production: env vars and secret managers', u: 'https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html' },
            { t: 'Logging, monitoring and handling API failures', u: 'https://platform.claude.com/docs/en/api/errors' },
            { t: 'Edge AI and TinyML on microcontrollers', u: 'https://ai.google.dev/edge/litert/microcontrollers/overview', d: 'emb', star: 1 },
            { t: 'Add an AI feature to a web app', u: 'https://platform.claude.com/docs/en/get-started', d: 'it' },
            { t: 'Managed AI on the cloud (Amazon Bedrock)', u: 'https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html', d: 'cloud' },
            { t: 'Capstone: ship an agent with one real tool, deployed, on your resume', u: 'https://www.anthropic.com/research/building-effective-agents', star: 1 }
          ]}
        ]
      }
    ]
  };
})();
