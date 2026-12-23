// C2. Tháp Hà Nội: chuyển n đĩa từ cọc 1 sang cọc 3, in số bước và từng bước
#include <bits/stdc++.h>
using namespace std;

string out;  // gom kết quả rồi in một lần cho nhanh

// chuyển n đĩa trên cùng từ cọc from sang cọc to, dùng cọc via làm trung gian
void hanoi(int n, int from, int to, int via) {
    if (n == 0) return;                                    // @co-so
    hanoi(n - 1, from, via, to);                           // @don-di
    out += to_string(from) + ' ' + to_string(to) + '\n';  // @chuyen
    hanoi(n - 1, via, to, from);                           // @don-lai
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("HANOI.INP", "r")) {
        freopen("HANOI.INP", "r", stdin);
        freopen("HANOI.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    hanoi(n, 1, 3, 2);
    cout << (1LL << n) - 1 << '\n' << out;                 // @in-kq
    return 0;
}
