// C5. Sinh tổ hợp, chỉnh hợp, có lặp và không lặp bằng một hàm quay lui
// t = 1: tổ hợp chập k (tăng ngặt)      t = 2: tổ hợp lặp (không giảm)
// t = 3: chỉnh hợp không lặp (khác nhau) t = 4: chỉnh hợp lặp (tùy ý)
#include <bits/stdc++.h>
using namespace std;

int n, k, t, total = 0;
int a[12];
bool used[12];
string out;

void gen(int pos) {
    if (pos == k) {
        for (int i = 0; i < k; i++) out += to_string(a[i]) + (i + 1 < k ? " " : "\n");  // @in-day
        total++;
        return;
    }
    // tổ hợp: phần tử sau không nhỏ hơn phần tử trước (t = 1 còn phải lớn hơn hẳn)
    int from = (t <= 2 && pos > 0) ? a[pos - 1] + (t == 1 ? 1 : 0) : 1;  // @bat-dau
    // t = 1: chừa đủ chỗ cho k − pos − 1 phần tử lớn hơn phía sau, nên v ≤ n − (k − pos − 1)
    int to = (t == 1) ? n - (k - pos - 1) : n;
    for (int v = from; v <= to; v++) {
        if (t == 3 && used[v]) continue;                   // @bo-qua
        a[pos] = v;                                        // @chon
        used[v] = true;
        gen(pos + 1);
        used[v] = false;                                   // @tra-lai
    }
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("TOHOP.INP", "r")) {
        freopen("TOHOP.INP", "r", stdin);
        freopen("TOHOP.OUT", "w", stdout);
    }
    // @file-io-end
    cin >> n >> k >> t;
    gen(0);
    cout << total << '\n' << out;                          // @in-kq
    return 0;
}
