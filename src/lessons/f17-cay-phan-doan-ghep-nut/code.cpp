// F17. Sổ lãi lỗ: sửa lãi một ngày, hỏi tổng lớn nhất của một chuỗi ngày liên tiếp nằm trong [l, r].
// Mỗi nút cây phân đoạn giữ 4 số của đoạn nó quản lý: tổng, tiền tố lớn nhất, hậu tố lớn nhất, đoạn con
// lớn nhất. Hai nút liền nhau ghép được trong O(1), nên mọi thao tác O(log n).
// Cây dựng từ dưới lên: size là lũy thừa của 2, lá của ngày i là size + i - 1, nút k có con 2k và 2k + 1.
#include <bits/stdc++.h>
using namespace std;

struct Info {
    long long sum, pre, suf, best;
};
const long long NEG = -1e18;               // "âm vô cùng", cộng hai lần vẫn chưa tràn long long
const Info EMPTY = {0, NEG, NEG, NEG};     // đoạn rỗng: ghép với nó không làm thay đổi gì

Info leaf(long long x) { return {x, x, x, x}; }

// A nằm ngay bên trái B
Info merge(const Info &A, const Info &B) {
    Info C;
    C.sum = A.sum + B.sum;
    C.pre = max(A.pre, A.sum + B.pre);
    C.suf = max(B.suf, B.sum + A.suf);
    C.best = max({A.best, B.best, A.suf + B.pre});  // @ghep
    return C;
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("LAILO.INP", "r")) {
        freopen("LAILO.INP", "r", stdin);
        freopen("LAILO.OUT", "w", stdout);
    }
    // @file-io-end
    int n, q;
    cin >> n >> q;
    int size = 1;
    while (size < n) size <<= 1;
    vector<Info> t(2 * size, EMPTY);
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        t[size + i] = leaf(x);
    }
    for (int k = size - 1; k >= 1; k--) t[k] = merge(t[2 * k], t[2 * k + 1]);  // @dung
    while (q--) {
        int type;
        cin >> type;
        if (type == 1) {
            int i;
            long long x;
            cin >> i >> x;
            int k = size + i - 1;
            t[k] = leaf(x);                                                // @gan
            for (k >>= 1; k >= 1; k >>= 1) t[k] = merge(t[2 * k], t[2 * k + 1]);  // @len
        } else {
            int l, r;
            cin >> l >> r;
            // L gom các nút từ biên trái vào, R gom từ biên phải vào; giữ đúng thứ tự trái-phải
            Info L = EMPTY, R = EMPTY;
            for (int a = size + l - 1, b = size + r; a < b; a >>= 1, b >>= 1) {
                if (a & 1) L = merge(L, t[a++]);                          // @lay-trai
                if (b & 1) R = merge(t[--b], R);                          // @lay-phai
            }
            cout << merge(L, R).best << '\n';                             // @hoi
        }
    }
    return 0;
}
