// F6. Hàng đợi ưu tiên bằng heap nhị phân (min-heap) tự cài trên mảng, đánh số từ 1:
// nút i có con 2i, 2i+1 và cha i/2; cha luôn <= con nên gốc heap[1] là nhỏ nhất.
// Thêm: đặt ở cuối rồi vun lên. Lấy: đưa phần tử cuối lên gốc rồi vun xuống. Mỗi thao tác O(log n).
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("UUTIEN.INP", "r")) {
        freopen("UUTIEN.INP", "r", stdin);
        freopen("UUTIEN.OUT", "w", stdout);
    }
    // @file-io-end
    int q;
    cin >> q;
    vector<long long> heap(q + 1);
    int sz = 0;
    while (q--) {
        int t;
        cin >> t;
        if (t == 1) {
            long long x;
            cin >> x;
            heap[++sz] = x;                                                       // @them
            int i = sz;
            while (i > 1 && heap[i / 2] > heap[i]) swap(heap[i / 2], heap[i]), i /= 2;  // @vun-len
        } else if (sz == 0) {
            cout << "EMPTY\n";                                                    // @rong
        } else if (t == 3) {
            cout << heap[1] << '\n';                                              // @xem
        } else {
            cout << heap[1] << '\n';
            heap[1] = heap[sz--];                                                 // @lay
            int i = 1;
            while (true) {
                int c = 2 * i;
                if (c > sz) break;
                if (c + 1 <= sz && heap[c + 1] < heap[c]) c++;                    // @chon-con
                if (heap[i] <= heap[c]) break;
                swap(heap[i], heap[c]), i = c;                                    // @vun-xuong
            }
        }
    }
    cout << sz << '\n';                                                           // @in-kq
    return 0;
}
