// Danh mục 176 bài. Mỗi dòng: mã | mức | tên bài (dấu * = phần ngoài IOI) | tên tiếng Anh để tìm | mô phỏng phải cho thấy
import { fold } from '../engine/text';

export type Level = 1 | 2 | 3 | 4;

export interface Topic {
  code: string;
  group: string;
  level: Level;
  title: string;
  en: string;
  show: string;
  /** true: cả bài ngoài đề cương IOI; chuỗi: chỉ phần này ngoài IOI. */
  outsideIOI?: true | string;
  /** Nhóm L là trang tương tác, không bắt buộc có generator. */
  interactiveOnly?: boolean;
}

export const LEVELS: Record<Level, string> = {
  1: 'Nền tảng',
  2: 'Cấp tỉnh và Olympic 30/4',
  3: 'Quốc gia',
  4: 'Đội tuyển quốc tế',
};

export const GROUPS: { id: string; name: string }[] = [
  { id: 'A', name: 'Số học, tổ hợp, trò chơi' },
  { id: 'B', name: 'Sắp xếp, tìm kiếm, kỹ thuật mảng' },
  { id: 'C', name: 'Đệ quy, sinh, quay lui, chia để trị' },
  { id: 'D', name: 'Tham lam' },
  { id: 'E', name: 'Quy hoạch động' },
  { id: 'F', name: 'Cấu trúc dữ liệu' },
  { id: 'G', name: 'Đồ thị cơ bản' },
  { id: 'H', name: 'Cây và đồ thị nâng cao' },
  { id: 'I', name: 'Xâu ký tự' },
  { id: 'K', name: 'Hình học tính toán' },
  { id: 'L', name: 'Kỹ năng làm bài thi' },
];

const RAW = `
A1|1|Độ phức tạp thuật toán, O lớn|big o complexity asymptotic|Số phép tính tăng theo n, so các đường log n, n, n log n, n², 2ⁿ
A2|1|Đổi cơ số|base conversion radix|Chia lấy dư từng bước, ghép chữ số ngược
A3|1|Kiểm tra số nguyên tố đến căn n|primality test trial division sqrt|Các cặp ước đối xứng qua căn n
A4|1|Sàng Eratosthenes|sieve of eratosthenes prime|Lưới số, gạch bội của từng số nguyên tố
A5|2|Sàng trên đoạn [L, R]|segmented sieve|Bội đầu tiên trong đoạn và phép dời chỉ số
A6|1|Phân tích thừa số nguyên tố, sàng ước nhỏ nhất|prime factorization smallest prime factor spf|Cây thừa số, tra bảng ước nhỏ nhất
A7|1|ƯCLN, BCNN, thuật toán Euclid|gcd lcm euclidean algorithm|Lấp hình chữ nhật bằng hình vuông
A8|3|Euclid mở rộng, nghịch đảo modulo *|extended euclid modular inverse|Bảng hệ số x, y khi quay lui
A9|1|Lũy thừa nhanh theo modulo|binary exponentiation fast power modpow|Bit của số mũ và các lần bình phương
A10|2|Hàm phi Euler, số ước, tổng ước|euler totient phi divisor count sum|Tính từ dạng phân tích thừa số
A11|2|Số nguyên lớn: cộng, trừ, nhân, chia số nhỏ|big integer bignum arbitrary precision|Đặt tính theo cột, ô nhớ chạy sang trái
A12|1|Thao tác bit|bit manipulation bitwise and or xor shift|Hai dãy bit và kết quả AND, OR, XOR, dịch bit
A13|2|Hoán vị, tổ hợp, tam giác Pascal, C(n, k) modulo|permutation combination binomial pascal triangle ncr|Tam giác Pascal lấp dần
A14|2|Nguyên lý bao hàm loại trừ|inclusion exclusion principle|Biểu đồ Venn, dấu cộng trừ từng miền
A15|3|Số Catalan, bài toán chia kẹo Euler|catalan number stars and bars|Dãy ngoặc và đường đi trên lưới tương ứng
A16|3|Định lý thặng dư Trung Hoa|chinese remainder theorem crt|Các vòng số dư gặp nhau
A17|3|Nhân ma trận, lũy thừa ma trận *|matrix multiplication matrix exponentiation|Hàng nhân cột, áp dụng tính Fibonacci lớn
A18|4|Miller-Rabin, Pollard rho|miller rabin pollard rho primality factorization|Dãy bình phương và chu trình hình chữ rho
A19|3|Trò chơi thắng thua, Nim, Sprague-Grundy *|game theory nim sprague grundy mex|Đồ thị trạng thái tô thắng, thua; giá trị mex
B1|1|Sắp xếp nổi bọt, chọn, chèn|bubble sort selection sort insertion sort|Phần đã sắp và chưa sắp, đếm phép đổi chỗ
B2|2|Sắp xếp trộn, đếm nghịch thế|merge sort inversion count|Cây chia đôi, hai con trỏ khi trộn, số nghịch thế cộng thêm
B3|2|Sắp xếp nhanh, tìm phần tử thứ k|quick sort quickselect kth element partition|Phân hoạch quanh chốt, ca chọn chốt xấu
B4|2|Sắp xếp vun đống|heap sort|Mảng và cây heap song song
B5|1|Đếm phân phối, sắp xếp theo cơ số|counting sort radix sort|Đếm vào ô, từng lượt chữ số
B6|1|Tìm kiếm tuần tự, tìm kiếm nhị phân, cận dưới, cận trên|linear search binary search lower bound upper bound|Khoảng [l, r] co lại, bất biến hai phía
B7|2|Tìm kiếm nhị phân theo kết quả|binary search on answer|Trục đáp án đúng, sai và hàm kiểm tra
B8|3|Tìm kiếm tam phân|ternary search unimodal|Hàm một đỉnh, bỏ một phần ba mỗi bước
B9|1|Mảng cộng dồn một và hai chiều|prefix sum 2d prefix sums|Cộng trừ bốn miền chữ nhật
B10|2|Mảng hiệu một và hai chiều|difference array 2d|Đánh dấu hai đầu rồi cộng dồn
B11|2|Hai con trỏ, cửa sổ trượt|two pointers sliding window|Hai mép cửa sổ chỉ tiến, không lùi
B12|2|Nén tọa độ (rời rạc hóa)|coordinate compression discretization|Trục thật ánh xạ sang chỉ số
B13|2|Bảng băm *|hash table hashing chaining|Ô băm, va chạm và chuỗi móc nối
B14|3|Chia đôi tập (gặp nhau ở giữa)|meet in the middle|Hai nửa sinh tổng rồi ghép
B15|3|Chia căn|sqrt decomposition square root|Khối nguyên và phần lẻ hai đầu
B16|3|Thuật toán Mo|mo's algorithm offline queries|Thứ tự truy vấn và bước di chuyển hai đầu
B17|4|Tìm kiếm nhị phân song song|parallel binary search|Nhiều truy vấn cùng thu hẹp khoảng
C1|1|Đệ quy: giai thừa, Fibonacci|recursion factorial fibonacci call stack|Ngăn xếp lời gọi, cây gọi có nhánh lặp
C2|1|Tháp Hà Nội|tower of hanoi|Đĩa di chuyển khớp với lời gọi đang chạy
C3|1|Sinh dãy nhị phân, sinh tập con|generate binary strings subsets|Cây lựa chọn 0 và 1
C4|1|Sinh hoán vị|generate permutations next permutation|Phương pháp sinh kế tiếp và quay lui
C5|1|Sinh tổ hợp, chỉnh hợp, có lặp và không lặp|generate combinations arrangements|Ràng buộc tăng dần cắt nhánh
C6|2|N quân hậu|n queens backtracking|Bàn cờ và cây quay lui cùng lúc, ô bị khống chế
C7|2|Mã đi tuần|knight's tour warnsdorff|Quay lui thường và heuristic Warnsdorff
C8|2|Giải Sudoku|sudoku solver backtracking|Tập ứng viên mỗi ô, lúc quay lui
C9|2|Nhánh cận: người du lịch, cái túi|branch and bound tsp knapsack|Cận tại từng nút, nhánh bị cắt
C10|2|Chia để trị: đoạn con có tổng lớn nhất|divide and conquer maximum subarray|Nửa trái, nửa phải, đoạn vắt qua giữa
C11|3|Nhân nhanh Karatsuba|karatsuba multiplication|Từ bốn phép nhân con còn ba
C12|4|Chia để trị CDQ|cdq divide and conquer offline|Nửa trái cập nhật, nửa phải hỏi
C13|4|Ngẫu nhiên hóa, leo đồi, tôi luyện mô phỏng|randomized hill climbing simulated annealing|Lời giải hiện tại dao động theo nhiệt độ
D1|1|Chọn nhiều hoạt động nhất|activity selection interval scheduling greedy|Đoạn trên trục, chọn theo giờ kết thúc
D2|2|Phủ đoạn, xếp phòng ít nhất|interval covering interval partitioning meeting rooms|Đường quét và số đoạn chồng nhau
D3|1|Đổi tiền và khi nào tham lam sai|coin change greedy counterexample|Phản ví dụ đặt cạnh lời giải quy hoạch động
D4|1|Cái túi phân số|fractional knapsack|Lấy theo giá trị trên khối lượng
D5|2|Lập lịch có hạn chót dùng heap|job scheduling deadlines heap|Heap giữ việc đang chọn, thay việc kém nhất
D6|2|Ghép số lớn nhất, lập luận đổi chỗ|largest number exchange argument|Đổi hai phần tử kề, so kết quả
D7|2|Lập lịch hai máy (Johnson)|johnson's rule two machine flow shop|Biểu đồ Gantt hai máy
D8|2|Mã Huffman|huffman coding|Ghép hai nút nhỏ nhất thành cây
D9|3|Tham lam có hoàn tác|greedy with undo regret heap|Lựa chọn cũ bị thay bằng heap
E1|1|Nhớ hóa và lập bảng|memoization tabulation dynamic programming|Cây gọi bị cắt nhánh lặp, bảng lấp dần
E2|1|Đường đi trên lưới|grid path dp|Ô lấy giá trị từ trên và trái, truy vết
E3|1|Đoạn con có tổng lớn nhất (Kadane)|kadane maximum subarray sum|Nối tiếp hay bắt đầu lại
E4|2|Dãy con tăng dài nhất, O(n²) và O(n log n)|longest increasing subsequence lis patience|Mảng đuôi nhỏ nhất và tìm nhị phân
E5|2|Dãy con chung dài nhất|longest common subsequence lcs|Mũi tên nguồn ở từng ô, truy vết
E6|2|Khoảng cách chỉnh sửa xâu|edit distance levenshtein|Ba phép chèn, xóa, thay
E7|2|Cái túi 0/1, giảm về một chiều|0/1 knapsack 1d dp|Chọn hay không chọn; vì sao duyệt ngược
E8|2|Cái túi không giới hạn, có giới hạn số lượng|unbounded knapsack bounded knapsack binary splitting|Duyệt xuôi và tách theo lũy thừa hai
E9|2|Đổi tiền, đếm cách, tổng tập con dùng bitset|coin change counting subset sum bitset|Dãy bit dịch và OR
E10|2|Quy hoạch động trên đoạn: nhân dãy ma trận, gộp đá|interval dp matrix chain multiplication stone merging|Lấp bảng theo độ dài đoạn, điểm cắt k
E11|2|Xâu con và dãy con đối xứng|longest palindromic substring subsequence|Mở rộng từ đoạn ngắn
E12|3|Quy hoạch động bitmask: người du lịch, phân công|bitmask dp tsp assignment|Mặt nạ bit và đỉnh cuối
E13|3|Lát gạch theo đường biên|broken profile dp tiling|Hồ sơ biên dịch từng ô
E14|3|Quy hoạch động chữ số|digit dp|Cây chữ số với cờ chặn trên
E15|3|Quy hoạch động trên cây|tree dp|Giá trị gửi từ con lên cha
E16|3|Đổi gốc cây|rerooting dp|Lượt lên rồi lượt xuống
E17|2|Quy hoạch động trên đồ thị có hướng không chu trình|dag dp topological|Tính theo thứ tự tô pô
E18|3|Đếm cấu hình, tìm cấu hình thứ k|counting kth configuration ranking|Trừ dần số cấu hình theo nhánh
E19|2|Quy hoạch động theo máy trạng thái|state machine dp stock buy sell|Sơ đồ trạng thái mua, bán, giữ
E20|3|Xác suất và kỳ vọng|probability expected value dp|Cây xác suất gộp về bảng
E21|3|Kết hợp cây Fenwick, cây phân đoạn|dp with fenwick segment tree optimization|Truy vấn cực trị thay cho vòng lặp trong
E22|3|Tối ưu bằng hàng đợi đơn điệu|monotonic queue dp optimization|Ứng viên bị loại ở hai đầu
E23|3|Tối ưu bao lồi, cây Li Chao|convex hull trick li chao tree|Họ đường thẳng và bao dưới
E24|3|Tối ưu chia để trị|divide and conquer dp optimization|Khoảng điểm cắt tối ưu thu hẹp
E25|4|Tối ưu Knuth|knuth optimization|Ma trận điểm cắt đơn điệu
E26|4|Tổng trên tập con (SOS)|sum over subsets sos dp|Lan theo từng bit trên khối lập phương
E27|4|Tối ưu Aliens (nhân tử Lagrange)|aliens trick lagrangian relaxation wqs|Đường cong lồi và độ dốc lambda
E28|4|Slope trick|slope trick|Hàm lồi từng khúc và hai heap
F1|1|Mảng động, danh sách liên kết|dynamic array vector linked list|Nhân đôi dung lượng; đổi con trỏ khi chèn, xóa
F2|1|Ngăn xếp: dấu ngoặc, biểu thức hậu tố|stack balanced parentheses postfix|Đẩy và lấy theo từng ký tự
F3|2|Ngăn xếp đơn điệu: hình chữ nhật lớn nhất|monotonic stack largest rectangle histogram|Cột bị lấy ra và diện tích tính được
F4|1|Hàng đợi, hàng đợi hai đầu, hàng đợi vòng|queue deque circular buffer|Hai chỉ số đầu, cuối quay vòng
F5|2|Hàng đợi đơn điệu: min, max trên cửa sổ trượt|monotonic deque sliding window minimum maximum|Phần tử hết hạn và phần tử vô ích
F6|1|Heap nhị phân, hàng đợi ưu tiên|binary heap priority queue|Vun lên, vun xuống trên cây và mảng
F7|1|Cây nhị phân và các phép duyệt|binary tree traversal preorder inorder postorder level order|Trước, giữa, sau, theo mức
F8|1|Cây tìm kiếm nhị phân|binary search tree bst|Đường tìm; ba ca xóa nút
F9|3|Cây cân bằng AVL|avl tree rotation balanced|Hệ số cân bằng và phép xoay
F10|1|Dùng set, map, multiset của thư viện|set map multiset stl|Thứ tự phần tử, cận dưới, đếm tần suất
F11|2|Các tập rời nhau (DSU)|disjoint set union union find|Nối cây theo cỡ và nén đường đi
F12|2|Bảng thưa (sparse table)|sparse table rmq|Hai khối phủ chồng lên đoạn hỏi
F13|2|Cây Fenwick (BIT)|fenwick tree binary indexed tree bit|Bit thấp nhất quyết định bước nhảy
F14|3|Cây Fenwick hai chiều *|2d fenwick tree|Miền chữ nhật được cộng
F15|2|Cây phân đoạn (segment tree)|segment tree range query point update|Nút phủ đủ, phủ một phần, ngoài đoạn
F16|3|Cây phân đoạn cập nhật lười|lazy propagation segment tree|Nhãn lười đọng lại rồi đẩy xuống
F17|3|Cây phân đoạn với nút mang thông tin ghép|segment tree merge nodes max subarray|Ghép tổng, tiền tố, hậu tố, đoạn tốt nhất
F18|3|Cây trộn (merge sort tree)|merge sort tree|Dãy đã sắp ở mỗi nút và tìm nhị phân
F19|2|Cây Trie|trie prefix tree|Thêm từ, tiền tố chung, đếm
F20|3|Trie nhị phân: XOR lớn nhất|binary trie maximum xor|Đi nhánh bit ngược nếu có
F21|4|DSU có quay lui|dsu rollback|Ngăn xếp thay đổi và hoàn tác
F22|4|Cây phân đoạn bền vững|persistent segment tree|Các phiên bản dùng chung nút
F23|4|Treap|treap cartesian tree split merge|Tách và ghép theo khóa, độ ưu tiên
F24|4|Cây phân đoạn cấp phát động, hai chiều *|dynamic segment tree 2d segment tree|Nút chỉ sinh ra khi cần
G1|1|Biểu diễn đồ thị: ma trận kề, danh sách kề, danh sách cạnh|graph representation adjacency matrix adjacency list edge list|Ba dạng đồng bộ khi thêm, xóa cạnh
G2|1|Duyệt theo chiều sâu (DFS)|depth first search dfs|Ngăn xếp, thời điểm vào ra, loại cạnh
G3|1|Duyệt theo chiều rộng (BFS)|breadth first search bfs|Hàng đợi và các lớp khoảng cách
G4|1|Loang trên lưới|flood fill grid bfs|Vùng lan theo bốn hướng, tám hướng
G5|1|Thành phần liên thông|connected components|Tô màu từng thành phần
G6|2|Kiểm tra đồ thị hai phía|bipartite check two coloring|Tô hai màu, chỉ ra chu trình lẻ
G7|2|Phát hiện và truy vết chu trình|cycle detection|Cạnh ngược khép vòng
G8|2|Sắp xếp tô pô|topological sort kahn|Bậc vào về 0, hàng đợi Kahn
G9|2|Cầu và đỉnh khớp|bridges articulation points tarjan low link|Giá trị num, low trên cây DFS
G10|2|Thành phần liên thông mạnh: Tarjan, Kosaraju|strongly connected components scc tarjan kosaraju|Ngăn xếp Tarjan, đồ thị co
G11|2|Dijkstra|dijkstra shortest path priority queue|Heap, đỉnh đã chốt, cạnh được giãn; phản ví dụ trọng số âm
G12|3|BFS 0-1|0-1 bfs deque|Hàng đợi hai đầu, đẩy trước hay sau
G13|3|Bellman-Ford, SPFA, chu trình âm|bellman ford spfa negative cycle|Từng vòng giãn cạnh, vòng thứ n còn giảm
G14|2|Floyd-Warshall, bao đóng bắc cầu|floyd warshall transitive closure all pairs|Ma trận theo đỉnh trung gian k
G15|2|Cây khung nhỏ nhất: Kruskal|minimum spanning tree kruskal mst|Cạnh đã sắp, DSU, cạnh bị loại
G16|2|Cây khung nhỏ nhất: Prim|minimum spanning tree prim mst|Lát cắt và cạnh nhẹ nhất
G17|2|Đường đi, chu trình Euler|eulerian path circuit hierholzer|Bậc đỉnh, thuật toán Hierholzer
G18|2|Đường đi, chu trình Hamilton|hamiltonian path cycle|Quay lui, đối chiếu bài E12
G19|3|Tô màu đồ thị, đồ thị phẳng|graph coloring planar graph euler formula|Tô màu tham lam, công thức Euler V - E + F
H1|3|Trải cây thành mảng (Euler tour)|euler tour tree flattening|Cây con thành một đoạn liên tiếp
H2|3|Tổ tiên chung gần nhất bằng nhảy nhị phân|lowest common ancestor lca binary lifting|Bước nhảy lũy thừa hai
H3|3|Tổ tiên chung gần nhất bằng bảng thưa|lca euler tour sparse table rmq|Dãy Euler và đoạn cần lấy min
H4|3|Đường kính, tâm, trọng tâm của cây|tree diameter center centroid|Hai lượt BFS; cỡ các nhánh
H5|3|Gộp nhỏ vào lớn|small to large dsu on tree|Tập nhỏ đổ vào tập lớn, đếm lần chuyển
H6|4|Phân rã nặng nhẹ (HLD)|heavy light decomposition hld|Chuỗi nặng và các đoạn trên mảng
H7|4|Phân rã trọng tâm|centroid decomposition|Cây trọng tâm theo từng lớp
H8|4|Cây ảo|virtual tree auxiliary tree|Đỉnh khóa và LCA được giữ lại
H9|3|Đồ thị hàm: chu trình và đuôi|functional graph cycle tail|Mỗi đỉnh một cạnh ra
H10|3|Đường đi ngắn nhất trên đồ thị trạng thái nhiều lớp|layered graph state shortest path|Các lớp sao chép và cạnh qua lớp
H11|4|Thành phần song liên thông, cây khối khớp|biconnected components block cut tree|Khối cạnh và cây thu gọn
H12|4|2-SAT|2-sat satisfiability implication graph|Đồ thị kéo theo và thành phần liên thông mạnh
H13|3|Ghép cặp hai phía: thuật toán Kuhn|bipartite matching kuhn augmenting path|Đường tăng luân phiên
H14|4|Hopcroft-Karp *, định lý König|hopcroft karp konig theorem|Lớp BFS và nhiều đường tăng một lượt
H15|3|Luồng cực đại: Ford-Fulkerson, Edmonds-Karp|max flow ford fulkerson edmonds karp|Đồ thị thặng dư và cạnh ngược
H16|4|Luồng cực đại: Dinic *|max flow dinic|Đồ thị phân lớp, luồng chặn
H17|4|Lát cắt nhỏ nhất và ứng dụng|min cut|Hai phía lát cắt sau khi hết đường tăng
H18|4|Luồng chi phí nhỏ nhất *|min cost max flow mcmf|Đường tăng rẻ nhất mỗi lượt
H19|4|Thuật toán Hungary|hungarian algorithm assignment problem|Nhãn đỉnh và cạnh chặt
I1|1|Xử lý xâu cơ bản: tần suất, đối xứng, tách từ|string basics frequency palindrome tokenize|Con trỏ hai đầu, bảng đếm
I2|1|Tìm xâu con trực tiếp|naive string matching|Mẫu trượt từng vị trí
I3|2|Băm xâu *|string hashing rolling hash|Băm tiền tố, lấy băm đoạn con, va chạm
I4|2|KMP và hàm tiền tố *|kmp prefix function|Mẫu trượt theo hàm tiền tố
I5|3|Hàm Z|z function z algorithm|Hộp [l, r] và phần dùng lại
I6|3|Manacher|manacher palindrome|Bán kính đối xứng qua tâm
I7|3|Hoán vị vòng nhỏ nhất|minimum cyclic shift booth|Hai ứng viên loại nhau
I8|4|Aho-Corasick *|aho corasick automaton|Trie có liên kết lùi
I9|4|Mảng hậu tố và LCP *|suffix array lcp|Các vòng nhân đôi độ dài
I10|4|Automat hậu tố *|suffix automaton sam|Tách trạng thái và liên kết hậu tố
K1|2|Điểm, vectơ, tích vô hướng, tích có hướng|point vector dot product cross product|Kéo điểm, giá trị đổi theo
K2|2|Hướng rẽ của ba điểm|orientation ccw cross product|Rẽ trái, rẽ phải, thẳng hàng
K3|2|Hai đoạn thẳng cắt nhau|segment intersection|Bốn phép xét hướng và ca chạm đầu mút
K4|2|Khoảng cách từ điểm đến đường thẳng, đoạn thẳng|point line segment distance projection|Hình chiếu trong hay ngoài đoạn
K5|2|Diện tích đa giác, định lý Pick|polygon area shoelace pick theorem|Diện tích có dấu cộng dồn
K6|3|Điểm nằm trong đa giác|point in polygon ray casting|Tia và số lần cắt
K7|3|Bao lồi: Graham, chuỗi đơn điệu|convex hull graham scan monotone chain|Ngăn xếp bỏ điểm rẽ sai hướng
K8|3|Sắp xếp theo góc|polar angle sort|Tia quay quanh gốc
K9|3|Cặp điểm gần nhất|closest pair of points|Dải giữa rộng 2d
K10|3|Đường quét: diện tích hợp các hình chữ nhật|sweep line union of rectangles area|Đường quét và độ dài được phủ
K11|4|Thước kẹp xoay|rotating calipers|Cặp điểm đối và hai đường song song
K12|4|Giao nửa mặt phẳng *|half plane intersection|Miền giao bị cắt dần
L1|1|Đọc ràng buộc để đoán độ phức tạp|constraints complexity estimation|Nhập n, xem thuật toán nào kịp giờ
L2|2|Lấy điểm từng phần (subtask)|subtasks partial score|Một đề mẫu giải qua ba mức điểm
L3|2|Sinh dữ liệu và đối chiếu với vét cạn|stress testing brute force random test|Tìm ra bộ dữ liệu làm code sai
L4|1|Nhập xuất nhanh, tệp INP và OUT, lỗi hay mất điểm|fast io freopen file input output|Bản mẫu C++ và Python để sao chép
L5|3|Lớp P, NP, NP-khó và cách tiếp cận *|p np np-hard complexity classes approximation|So vét cạn với tham lam gần đúng
L6|4|Bài tương tác và bài nộp kết quả|interactive problems output only|Chơi với trình chấm giả lập
`;

function parseTitle(raw: string): { title: string; outsideIOI?: true | string } {
  const t = raw.trim();
  if (!t.includes('*')) return { title: t };
  if (t.endsWith('*')) return { title: t.slice(0, -1).trim(), outsideIOI: true };
  // Dấu * ở giữa: chỉ phần đứng ngay trước dấu * nằm ngoài IOI.
  const idx = t.indexOf('*');
  const before = t.slice(0, idx).trim();
  const part = before.split(',').pop()!.trim();
  return { title: (before + t.slice(idx + 1)).replace(/\s+,/g, ',').trim(), outsideIOI: part };
}

export const TOPICS: Topic[] = RAW.trim()
  .split('\n')
  .map((line) => {
    const [code, level, title, en, show] = line.split('|');
    const pt = parseTitle(title);
    const t: Topic = {
      code,
      group: code.replace(/\d+$/, ''),
      level: Number(level) as Level,
      title: pt.title,
      en,
      show,
    };
    if (pt.outsideIOI) t.outsideIOI = pt.outsideIOI;
    if (t.group === 'L') t.interactiveOnly = true;
    return t;
  });

export const TOPIC_BY_CODE = new Map(TOPICS.map((t) => [t.code, t]));

export function matchTopic(t: Topic, q: string): boolean {
  const f = fold(q).trim();
  if (!f) return true;
  const hay = fold(`${t.code} ${t.title} ${t.en}`);
  return f.split(/\s+/).every((w) => hay.includes(w));
}
