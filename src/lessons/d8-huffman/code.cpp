// D8. Mã Huffman: luôn ghép hai cây có tần suất nhỏ nhất; tổng các lần ghép = tổng độ dài mã
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("HUFFMAN.INP", "r")) {
        freopen("HUFFMAN.INP", "r", stdin);
        freopen("HUFFMAN.OUT", "w", stdout);
    }
    // @file-io-end
    int n;
    cin >> n;
    priority_queue<long long, vector<long long>, greater<long long>> pq;  // heap nhỏ nhất
    for (int i = 0; i < n; i++) {
        long long f;
        cin >> f;
        pq.push(f);                                            // @khoi-tao
    }
    long long total = 0;  // tới khoảng 10^14 · 17: cần long long
    while (pq.size() > 1) {
        long long x = pq.top(); pq.pop();
        long long y = pq.top(); pq.pop();                      // @lay-hai
        total += x + y;  // mọi ký tự trong hai cây dài thêm 1 bit
        pq.push(x + y);                                        // @ghep
    }
    cout << total << '\n';                                     // @in-kq
    return 0;
}
