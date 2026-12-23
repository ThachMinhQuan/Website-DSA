// E14. Đếm số x trong [A, B] có tổng chữ số chia hết cho K.
// dem(N) = số x trong [0, N] thỏa mãn; đáp án dem(B) - dem(A - 1).
// Đi qua các chữ số của N từ trái sang. Tiền tố của x hoặc còn "bám" đúng tiền tố của N (cờ chặn trên),
// hoặc đã nhỏ hơn hẳn (tự do: các chữ số sau chọn 0..9 tùy ý).
#include <bits/stdc++.h>
using namespace std;

int K;

long long dem(long long N) {
    if (N < 0) return 0;
    string D = to_string(N);
    vector<long long> fr(K, 0), nf(K);  // fr[r] = số tiền tố tự do có tổng chữ số chia K dư r
    int tight = 0;                      // tổng chữ số (mod K) của tiền tố bám chặn trên
    for (char ch : D) {
        int lim = ch - '0';
        fill(nf.begin(), nf.end(), 0);
        for (int r = 0; r < K; r++)
            if (fr[r])
                // tiền tố đã tự do: chữ số tiếp theo là gì cũng được
                for (int d = 0; d <= 9; d++) nf[(r + d) % K] += fr[r];   // @tu-do
        // tiền tố đang bám chọn chữ số nhỏ hơn lim: rời chặn trên, thành tự do
        for (int d = 0; d < lim; d++) nf[(tight + d) % K] += 1;          // @roi-chan
        tight = (tight + lim) % K;                                        // @bam-chan
        swap(fr, nf);
    }
    // cộng thêm chính N nếu tổng chữ số của nó chia hết cho K
    return fr[0] + (tight == 0 ? 1 : 0);                                  // @dem
}

int main() {
    ios_base::sync_with_stdio(false);
    cin.tie(nullptr);
    // @file-io-begin
    if (fopen("CHUSO.INP", "r")) {
        freopen("CHUSO.INP", "r", stdin);
        freopen("CHUSO.OUT", "w", stdout);
    }
    // @file-io-end
    long long A, B;
    cin >> A >> B >> K;
    cout << dem(B) - dem(A - 1) << '\n';                                  // @in-kq
    return 0;
}
